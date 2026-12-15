/* NLM: lagrer spillets fremgang på brukerkontoen, så den følger brukeren mellom enheter.
   Spillene lagrer som før i localStorage; denne fila speiler de nøklene til kontoen
   (nlm_save_progress / nlm_load_progress, supabase/fremgang.sql, spillnavn «ls-<spill>»).
   Bruk (etter nlm.js):
     <script src="../../nlm/sync.js" data-game="basarkongen" data-keys="basarkongen:"></script>
   data-keys: kommaseparerte prefikser for localStorage-nøklene spillet bruker.
   Uten innlogging skjer ingenting. Ved innlogging hentes kontoens lagring; er den nyere enn
   den i nettleseren, legges den inn og siden lastes på nytt (spillene leser lagringen ved start).
   Endringer lastes opp samlet noen sekunder etter siste lagring, og når siden lukkes. */
(function () {
  const me = document.currentScript;
  const game = me && me.dataset.game;
  const prefixes = ((me && me.dataset.keys) || '').split(',').map(s => s.trim()).filter(Boolean);
  if (!game || !prefixes.length || !window.NLM || !window.localStorage) return;
  const SERVER_GAME = 'ls-' + game, META = 'nlm-sync:' + game, MAX = 190000;
  const S = Storage.prototype, origSet = S.setItem, origRemove = S.removeItem;
  const match = k => typeof k === 'string' && prefixes.some(p => k.startsWith(p));
  const readMeta = () => { try { return JSON.parse(localStorage.getItem(META)) || {}; } catch (e) { return {}; } };
  const writeMeta = m => { try { origSet.call(localStorage, META, JSON.stringify(m)); } catch (e) {} };
  const snapshot = () => {
    const k = {};
    for (let i = 0; i < localStorage.length; i++) { const key = localStorage.key(i); if (match(key)) k[key] = localStorage.getItem(key); }
    return k;
  };
  let ready = false, applying = false, timer = null, lastUp = 0, busy = false, dirty = false;

  const touched = () => {
    if (applying) return;
    const m = readMeta(); m.t = Date.now(); writeMeta(m);
    if (ready) schedule();
  };
  S.setItem = function (k, v) { const r = origSet.call(this, k, v); if (this === localStorage && match(k)) touched(); return r; };
  S.removeItem = function (k) { const r = origRemove.call(this, k); if (this === localStorage && match(k)) touched(); return r; };

  function schedule() {
    dirty = true;
    if (timer) return; // spill som lagrer ofte: høyst én opplasting per 15 sekunder
    timer = setTimeout(() => { timer = null; upload(); }, Math.max(4000, 15000 - (Date.now() - lastUp)));
  }
  async function upload(keepalive) {
    const u = NLM.user(); if (!u || !ready || !dirty) return;
    const m = readMeta(), data = { t: m.t || Date.now(), k: snapshot() };
    const body = JSON.stringify(data); if (body.length > MAX) return;
    dirty = false; lastUp = Date.now(); clearTimeout(timer); timer = null;
    try {
      if (keepalive) {
        const c = window.NLM_CONFIG || {}, h = { apikey: c.key, 'Content-Type': 'application/json' };
        if (c.key && c.key.startsWith('eyJ')) h.Authorization = 'Bearer ' + c.key;
        const tok = JSON.parse(localStorage.getItem('nlm-session') || 'null');
        fetch(c.url.replace(/\/$/, '') + '/rest/v1/rpc/nlm_save_progress', { method: 'POST', keepalive: true, headers: h,
          body: JSON.stringify({ p_token: tok && tok.token, p_game: SERVER_GAME, p_data: data }) }).catch(() => {});
      } else await NLM.rpc('nlm_save_progress', { p_game: SERVER_GAME, p_data: data });
      writeMeta({ ...readMeta(), u: u.id, s: data.t });
    } catch (e) { dirty = true; }
  }

  async function sync() {
    const u = NLM.user(); if (!u || busy) return;
    busy = true; ready = false;
    try {
      const srv = await NLM.rpc('nlm_load_progress', { p_game: SERVER_GAME });
      const m = readMeta(), mine = m.u === u.id, local = snapshot();
      const hasSrv = srv && srv.k && typeof srv.k === 'object';
      const unsynced = mine && (m.t || 0) > (m.s || 0);
      if (hasSrv && (!mine || (srv.t > (m.s || 0) && !(unsynced && m.t > srv.t)))) {
        // kontoen har nyere fremgang: legg den inn i nettleseren
        const changed = Object.keys(local).length !== Object.keys(srv.k).length || Object.keys(srv.k).some(k => local[k] !== srv.k[k]);
        writeMeta({ u: u.id, t: srv.t, s: srv.t });
        if (changed) {
          applying = true;
          try { Object.keys(local).forEach(k => origRemove.call(localStorage, k)); Object.entries(srv.k).forEach(([k, v]) => origSet.call(localStorage, k, String(v))); }
          finally { applying = false; }
          location.reload(); return;
        }
        ready = true;
      } else {
        ready = true;
        if (!hasSrv ? Object.keys(local).length : unsynced || !mine) {
          if (!mine) writeMeta({ ...m, u: u.id, t: m.t || Date.now(), s: 0 });
          dirty = true; upload();
        } else writeMeta({ ...m, u: u.id });
      }
    } catch (e) { /* uten nett eller uten fremgang.sql: spillet virker som før, bare lokalt */ }
    finally { busy = false; }
  }

  let lastUser = NLM.user() && NLM.user().id;
  NLM.onChange(() => { const id = NLM.user() && NLM.user().id; if (id && id !== lastUser) { lastUser = id; sync(); } else if (!id) { lastUser = null; ready = false; } });
  const flush = () => { if (dirty && ready) upload(true); };
  addEventListener('pagehide', flush);
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
  if (lastUser) sync();
})();
