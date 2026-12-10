(function (global) {
  var keys = {
    km: "giro.demo.currentKm",
    price: "giro.demo.lastFuelPrice",
    records: "giro.demo.records",
    vehicle: "giro.demo.vehicle",
    insurance: "giro.demo.insurance",
  };

  function read(key, fallback) {
    var stored = localStorage.getItem(key);
    if (stored === null || stored.trim() === "") return fallback;
    var value = Number(stored);
    return Number.isFinite(value) && value >= 0 ? value : fallback;
  }

  function readJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  global.GiroDemoState = {
    readCurrentKm: function (fallback) {
      return read(keys.km, fallback);
    },
    raiseCurrentKm: function (value) {
      var km = Number(value);
      if (Number.isFinite(km) && km > read(keys.km, 0))
        localStorage.setItem(keys.km, String(km));
      return read(keys.km, 0);
    },
    readLastFuelPrice: function (fallback) {
      return read(keys.price, fallback);
    },
    saveLastFuelPrice: function (value) {
      var price = Number(value);
      if (Number.isFinite(price) && price > 0)
        localStorage.setItem(keys.price, String(price));
    },
    readRecords: function () {
      var list = readJson(keys.records, []);
      return Array.isArray(list) ? list : [];
    },
    addRecord: function (record) {
      if (!record || !record.title) return [];
      var list = global.GiroDemoState.readRecords();
      list.unshift(record);
      writeJson(keys.records, list);
      return list;
    },
    readVehicle: function (fallback) {
      var saved = readJson(keys.vehicle, null);
      return saved && saved.brand && saved.model ? saved : fallback;
    },
    saveVehicle: function (vehicle) {
      if (!vehicle || !vehicle.brand || !vehicle.model) return;
      writeJson(keys.vehicle, vehicle);
    },
    readInsurance: function () {
      return readJson(keys.insurance, null);
    },
    saveInsurance: function (insurance) {
      writeJson(keys.insurance, insurance);
    },
  };
})(window);
