const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const statePath = path.resolve(__dirname, "../giro-demo-state.js");
const insuranceScreenPath = path.resolve(
  __dirname,
  "../screens/insurance-registration.html",
);

function loadState(entries = [], failWrites = false) {
  assert.ok(fs.existsSync(statePath), "giro-demo-state.js must be restored");
  const storage = new Map(entries);
  const localStorage = {
    getItem(key) {
      return storage.has(key) ? storage.get(key) : null;
    },
    setItem(key, value) {
      if (failWrites) throw new Error("Storage unavailable");
      storage.set(key, String(value));
    },
  };
  const window = {};
  vm.runInNewContext(fs.readFileSync(statePath, "utf8"), {
    window,
    localStorage,
  });
  return window.GiroDemoState;
}

function readInsuranceScreen() {
  assert.ok(
    fs.existsSync(insuranceScreenPath),
    "insurance registration screen must exist",
  );
  return fs.readFileSync(insuranceScreenPath, "utf8");
}

function runInsuranceScreen(script, state, fields, window) {
  const document = {
    getElementById(id) {
      return fields[id];
    },
  };
  const context = { document, window, GiroDemoState: state };
  vm.runInNewContext(script, context);
  return context;
}

test("insurance records round-trip through demo state", () => {
  const state = loadState();
  const insurance = {
    provider: "Azul",
    policyNumber: "AP-123",
    validUntil: "2027-12-31",
  };

  assert.equal(typeof state.saveInsurance, "function");
  assert.equal(typeof state.readInsurance, "function");
  state.saveInsurance(insurance);
  assert.deepEqual(JSON.parse(JSON.stringify(state.readInsurance())), insurance);
});

test("malformed insurance JSON falls back to null", () => {
  const state = loadState([["giro.demo.insurance", "{"]]);

  assert.equal(typeof state.readInsurance, "function");
  assert.equal(state.readInsurance(), null);
});

test("insurance data with an invalid field type falls back to null", () => {
  const state = loadState([
    [
      "giro.demo.insurance",
      JSON.stringify({ provider: { name: "Azul" }, policyNumber: "AP-123", validUntil: "2027-12-31" }),
    ],
  ]);

  assert.equal(state.readInsurance(), null);
});

test("insurance storage reports write failures", () => {
  const state = loadState([], true);

  assert.equal(
    state.saveInsurance({ provider: "Azul", policyNumber: "AP-123", validUntil: "2027-12-31" }),
    false,
  );
});

test("insurance fields have visible labels and native required validation", () => {
  const html = readInsuranceScreen();
  const fields = [
    ["insurance-provider", "Seguradora"],
    ["insurance-policy-number", "Número da apólice"],
    ["insurance-valid-until", "Validade da apólice"],
  ];

  for (const [id, label] of fields) {
    const input = html.match(
      new RegExp(`<input\\b(?=[^>]*\\bid=[\"']${id}[\"'])[^>]*>`, "i"),
    );
    assert.ok(input, `${id} input exists`);
    assert.match(input[0], /\brequired\b/);
    if (id !== "insurance-valid-until") {
      assert.match(input[0], /pattern=["'][^"']*\\S[^"']*["']/);
    }
    assert.match(
      html,
      new RegExp(
        `<label\\b[^>]*>[\\s\\S]*?${label}[\\s\\S]*?<input\\b(?=[^>]*\\bid=[\"']${id}[\"'])`,
        "i",
      ),
    );
  }

  const skipLink = html.match(/<a\b[^>]*>[\s\S]*?Agora não[\s\S]*?<\/a>/i);
  assert.ok(skipLink, "Agora não link exists");
  const skipText = html.indexOf("Agora não");
  const skipStart = html.lastIndexOf("<a ", skipText);
  const skipEnd = html.indexOf("</a>", skipText);
  assert.ok(skipStart >= 0 && skipEnd >= 0);
  assert.ok(html.slice(skipStart, skipEnd + 4).includes('href="dashboard.html"'));
  assert.ok(/<form\b[^>]*onsubmit=["']submitInsurance\(event\)["']/.test(html));
  assert.ok(/<button\b[^>]*type=["']submit["'][^>]*>[\s\S]*?Salvar seguro/.test(html));
  assert.ok(/id=["']insurance-save-error["'][^>]*role=["']alert["']/.test(html));
  assert.match(skipLink[0], /\bhref=[\"']dashboard\.html[\"']/i);
});

test("saving insurance persists the form values and navigates to Dashboard", () => {
  const html = readInsuranceScreen();
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .map((match) => match[1].trim())
    .filter(Boolean);
  const script = scripts.at(-1);
  assert.ok(script, "screen has an inline application script");

  const state = loadState();
  const fields = {
    "insurance-provider": { value: "  Azul  " },
    "insurance-policy-number": { value: " AP-123 " },
    "insurance-valid-until": { value: "2027-12-31" },
  };
  const window = { location: { href: "" } };
  const context = runInsuranceScreen(script, state, fields, window);
  let prevented = false;

  context.submitInsurance({
    preventDefault() {
      prevented = true;
    },
  });

  assert.equal(prevented, true);
  assert.deepEqual(
    JSON.parse(JSON.stringify(state.readInsurance())),
    { provider: "Azul", policyNumber: "AP-123", validUntil: "2027-12-31" },
  );
  assert.equal(window.location.href, "dashboard.html");
});

test("failed insurance save keeps values and shows an accessible error", () => {
  const html = readInsuranceScreen();
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .map((match) => match[1].trim())
    .filter(Boolean);
  const script = scripts.at(-1);
  assert.ok(script, "screen has an inline application script");

  const state = loadState([], true);
  const error = { hidden: true, textContent: "" };
  const fields = {
    "insurance-provider": { value: "Azul" },
    "insurance-policy-number": { value: "AP-123" },
    "insurance-valid-until": { value: "2027-12-31" },
    "insurance-save-error": error,
  };
  const window = { location: { href: "" } };
  const context = runInsuranceScreen(script, state, fields, window);
  context.submitInsurance({ preventDefault() {} });

  assert.equal(window.location.href, "");
  assert.equal(error.hidden, false);
  assert.match(error.textContent, /Não foi possível salvar/);
  assert.equal(fields["insurance-provider"].value, "Azul");
});

test("saved insurance values prefill the form", () => {
  const html = readInsuranceScreen();
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .map((match) => match[1].trim())
    .filter(Boolean);
  const script = scripts.at(-1);
  assert.ok(script, "screen has an inline application script");

  const state = loadState();
  const insurance = {
    provider: "Azul",
    policyNumber: "AP-123",
    validUntil: "2027-12-31",
  };
  state.saveInsurance(insurance);
  const fields = {
    "insurance-provider": { value: "" },
    "insurance-policy-number": { value: "" },
    "insurance-valid-until": { value: "" },
  };
  runInsuranceScreen(script, state, fields, { location: { href: "" } });

  assert.deepEqual(
    Object.values(fields).map((field) => field.value),
    ["Azul", "AP-123", "2027-12-31"],
  );
});

test("vehicle submission saves the vehicle and opens insurance registration", () => {
  const vehiclePath = path.resolve(__dirname, "../screens/vehicle-registration.html");
  const html = fs.readFileSync(vehiclePath, "utf8");
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .map((match) => match[1].trim())
    .filter(Boolean);
  const script = scripts.at(-1);
  assert.ok(script, "vehicle screen has an inline application script");

  const state = loadState();
  const fields = {
    "input-marca": { value: "Toyota" },
    "input-modelo": { value: "Yaris" },
    "input-ano": { value: "2022" },
    "input-km": { value: "51500" },
    "input-placa": { value: "def1G23" },
    "summary-name": { textContent: "" },
    "summary-sub": { textContent: "" },
    "summary-km": { textContent: "" },
  };
  const document = { getElementById: (id) => fields[id] };
  const window = { location: { href: "" } };
  const context = { document, window, GiroDemoState: state };
  vm.runInNewContext(script, context);
  fields["input-km"].value = "51500";
  context.submitVehicle({ preventDefault() {} });

  assert.equal(window.location.href, "insurance-registration.html");
  assert.deepEqual(
    JSON.parse(JSON.stringify(state.readVehicle(null))),
    {
      brand: "Toyota",
      model: "Yaris",
      version: "",
      year: "2022",
      plate: "DEF1G23",
    },
  );
  assert.equal(state.readCurrentKm(0), 51500);
});

test("screen gallery and stage 1 step 5 feature insurance", () => {
  const index = fs.readFileSync(path.resolve(__dirname, "../index.html"), "utf8");
  const journey = fs.readFileSync(path.resolve(__dirname, "../journey.html"), "utf8");

  assert.ok(index.includes("<h2>Cadastro do seguro</h2>"), "gallery names the insurance screen");
  assert.ok(index.includes('src="screens/insurance-registration.html"'), "gallery embeds the insurance screen");
  assert.equal(/Cadastro concluído|registration-complete\.html/.test(index), false);
  assert.ok(/<span class="step-num">5<\/span>[\s\S]*?<h3>Cadastro do seguro<\/h3>/.test(journey));
  assert.ok(journey.includes('src="screens/insurance-registration.html"'));
  assert.ok(/Salvar seguro[\s\S]*?Dashboard/.test(journey));
  assert.equal(/Cadastro concluído|registration-complete\.html/.test(journey), false);
});

test("flow reset removes the saved insurance record", () => {
  const html = fs.readFileSync(path.resolve(__dirname, "../flow.html"), "utf8");
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .map((match) => match[1].trim())
    .filter(Boolean);
  const script = scripts.at(-1);
  assert.ok(script, "flow page has an inline application script");

  const storage = new Map([["giro.demo.insurance", "saved"]]);
  const localStorage = {
    removeItem(key) {
      storage.delete(key);
    },
  };
  const frame = { src: "", addEventListener() {} };
  const document = {
    documentElement: { style: { setProperty() {} } },
    getElementById(id) {
      if (id === "stage") return { clientWidth: 420, clientHeight: 820 };
      if (id === "app-frame") return frame;
      if (id === "screen-label") return { textContent: "" };
      return null;
    },
  };
  const window = { innerWidth: 1024, addEventListener() {} };
  const context = { document, localStorage, window };
  vm.runInNewContext(script, context);
  context.restartFlow();

  assert.equal(storage.has("giro.demo.insurance"), false);
  assert.equal(frame.src, "screens/onboarding.html");
});
