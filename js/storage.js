/* N7 Commander Companion — storage.js
   Lightweight localStorage wrapper. Everything stays on-device (offline). */

(function () {
  "use strict";

  var KEY = "n7codex.state.v1";

  function defaults() {
    return {
      lists: {},   // { listId: { itemIndex: true } }
      counts: {},  // { counterId: { slug: number } }
      open: {},    // { accId: true }
      navOpen: {}, // { me1: true } sidebar submenu state
      prefs: {}    // { prefKey: true } UI preferences
    };
  }

  var state = null;

  function load() {
    if (state) return state;
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        var d = defaults();
        state = Object.assign(d, parsed);
        return state;
      }
    } catch (e) {
      /* corrupt or blocked storage — start fresh */
    }
    state = defaults();
    return state;
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) { /* storage unavailable (private mode) — session only */ }
  }

  function isChecked(listId, idx) {
    var s = load();
    return !!(s.lists[listId] && s.lists[listId][idx]);
  }

  function setChecked(listId, idx, checked) {
    var s = load();
    if (!s.lists[listId]) s.lists[listId] = {};
    if (checked) s.lists[listId][idx] = true;
    else delete s.lists[listId][idx];
    save();
  }

  function listCount(listId) {
    var s = load();
    var obj = s.lists[listId] || {};
    return Object.keys(obj).length;
  }

  function getCount(counterId, slug) {
    var s = load();
    return (s.counts[counterId] && s.counts[counterId][slug]) || 0;
  }

  function setCount(counterId, slug, val) {
    var s = load();
    if (!s.counts[counterId]) s.counts[counterId] = {};
    s.counts[counterId][slug] = val;
    save();
  }

  function isAccOpen(accId) {
    var s = load();
    return !!s.open[accId];
  }

  function setAccOpen(accId, open) {
    var s = load();
    if (open) s.open[accId] = true;
    else delete s.open[accId];
    save();
  }

  function isNavOpen(group) {
    var s = load();
    return !!s.navOpen[group];
  }

  function setNavOpen(group, open) {
    var s = load();
    if (open) s.navOpen[group] = true;
    else delete s.navOpen[group];
    save();
  }

  function reset() {
    state = defaults();
    save();
  }

  function getPref(key, dflt) {
    var s = load();
    return (key in s.prefs) ? !!s.prefs[key] : !!dflt;
  }

  function setPref(key, val) {
    var s = load();
    s.prefs[key] = !!val;
    save();
  }

  window.N7Store = {
    load: load,
    save: save,
    isChecked: isChecked,
    setChecked: setChecked,
    listCount: listCount,
    getCount: getCount,
    setCount: setCount,
    isAccOpen: isAccOpen,
    setAccOpen: setAccOpen,
    isNavOpen: isNavOpen,
    setNavOpen: setNavOpen,
    getPref: getPref,
    setPref: setPref,
    reset: reset
  };
})();
