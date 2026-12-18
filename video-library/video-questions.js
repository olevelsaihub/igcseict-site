/* Teach Me questions for the ICT course (17 Dec 2026), copied from the reference course player. Open site (no accounts).
   Questions come from the page (#tm-questions) or video-library/questions/<type>.json; English and Urdu each keep their own times.
   Answers are kept in this browser only. Same rules as the reference course.
   Each English Teach Me lesson carries its questions in the page (<script type="application/json" id="tm-questions">),
   each placed right after the sentence it tests. Like the school's H5P interactive videos, the video stops at each one.
   A wrong answer sends the video back to the part the question is about, and the question comes again until it is right.
   Only the first answer is saved and scored. Answers, the furthest point watched and completion are saved to the
   student's account (teachme-api.php) and kept in this browser, so the score follows the student. Finishing the lesson
   opens the type's worked example and practice questions on the course page. */
(() => {
  'use strict';
  if (window.olvVideoQuiz) return;
  const STORE = 'olv-ict-teachme-v1';
  const BASE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  // One session request per page.
  // Open site: no accounts and no server copy. Answers stay in this browser.
  function session() { return Promise.resolve(null); }
  function post() { return Promise.resolve(null); }
  // Records are kept per account, so a shared computer does not carry one student's answers to the next.
  const readAll = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (_) { return {}; } };
  const writeAll = all => { try { localStorage.setItem(STORE, JSON.stringify(all)); } catch (_) { /* blocked storage: the server copy still counts */ } };
  const shuffle = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function questionsFile(typeId) {
    try {
      const el = document.getElementById('tm-questions'), spec = el && JSON.parse(el.textContent);
      if (spec && spec.type === typeId && Array.isArray(spec.questions)) return spec;
    } catch (_) { /* no questions: the lesson still plays */ }
    return {questions: []};
  }

  // A type is watched when its English lesson was finished (this browser or the account).
  async function watched(typeId) {
    const s = await session();
    if (s?.staff) return {staff: true, done: true};
    const server = s?.teachme?.[typeId] || {};
    const local = readAll()[s?.who || 'guest']?.[typeId] || {};
    return {done: !!(server.en?.done || local.en?.done), signedIn: !!s};
  }

  async function load(typeId, language, steps) {
    language = language === 'ur' ? 'ur' : 'en';
    const key = language;
    let spec = questionsFile(typeId);
    if (!spec.questions.length && BASE) {
      spec = await fetch(BASE + 'questions/' + String(typeId).toLowerCase() + '.json').then(r => r.ok ? r.json() : null).catch(() => null) || {questions: []};
      if (spec.type !== typeId || !Array.isArray(spec.questions)) spec = {questions: []};
    }
    // A question without a time for this language is left out (its video was not timed yet).
    spec = {...spec, questions: spec.questions.filter(q => q.at && q.at[language] != null)};
    const s = await session();
    const engine = window.TeachMeEngine;
    if (spec.questions.length && !engine) return null;
    const free = !!s?.staff, who = s?.who || 'guest';
    const all = readAll(), mine = all[who] ||= {}, byType = mine[typeId] ||= {};
    const record = byType[key] ||= {order: {}, a: {}, far: 0, done: null};
    record.c ||= {}; // questions first answered wrong, then got right on a later try (this browser)
    // The account's copy wins: answers given on another device, furthest point and completion.
    const server = s?.teachme?.[typeId]?.[key];
    const unsent = [];
    if (server) {
      for (const [id, a] of Object.entries(server.a || {})) record.a[id] = a;
      record.far = Math.max(record.far || 0, server.far || 0);
      record.done ||= server.done || null;
    }
    for (const id of Object.keys(record.a)) if (!server?.a?.[id]) unsent.push(id);
    const save = () => { const fresh = readAll(); (fresh[who] ||= {})[typeId] = {...(fresh[who][typeId] || {}), [key]: record}; writeAll(fresh); };
    const list = spec.questions.map(q => {
      const at = q.at?.[language], from = q.from?.[language];
      if (!Number.isFinite(at)) return null;
      // Options are shuffled once per student; answers are stored in the file's own order.
      const perm = q.options ? (record.order[q.id] ||= shuffle(q.options.length)) : null;
      const shown = {...q, at, from: Number.isFinite(from) ? from : Math.max(0, at - 15)};
      if (perm) {
        shown.options = perm.map(i => q.options[i]);
        if (q.kind === 'mcq') shown.answer = perm.indexOf(q.answer);
        if (q.kind === 'multi') shown.answers = q.answers.map(a => perm.indexOf(a));
      }
      const part = steps.findIndex(p => Math.abs(p.pauseAt - at) < 0.05);
      return {id: q.id, at, atPause: part >= 0, part, q: shown, perm};
    }).filter(Boolean).sort((a, b) => a.at - b.at);
    const byId = Object.fromEntries(list.map(x => [x.id, x]));
    // Staff answers are marked and shown like a student's but kept only for this visit.
    const skipped = {}, tried = {}, fixedNow = {}, lastRight = {};
    let previewDone = false;
    const toShown = (x, r) => x.perm == null ? r : x.q.kind === 'mcq' ? x.perm.indexOf(r) : (r || []).map(i => x.perm.indexOf(i));
    const toFile = (x, r) => x.perm == null ? String(r ?? '') : x.q.kind === 'mcq' ? (r >= 0 ? x.perm[r] : -1) : (r || []).map(i => x.perm[i]).sort((a, b) => a - b);
    const answer = id => {
      if (skipped[id]) return {skipped: true, ok: false, response: null};
      if (tried[id]) return {preview: true, ...tried[id]};
      const a = record.a[id], x = byId[id];
      return a && x ? {ok: !!a.ok, response: toShown(x, a.r), at: a.at} : null;
    };
    // A question is passed once it has been answered right: first time, or on a later try after watching again.
    // A finished lesson (or a teacher's skip) passes everything, so older wrong answers do not hold it up.
    const cleared = id => {
      if (skipped[id]) return true;
      if (tried[id]) return !!(tried[id].ok || fixedNow[id]);
      const a = record.a[id];
      return !!(a && (a.ok || record.c[id] || record.done));
    };
    const score = () => {
      const mark = x => record.a[x.id] || tried[x.id];
      const answered = list.filter(mark);
      const correct = answered.filter(x => mark(x).ok).length;
      return {answered: answered.length, correct, total: list.length, percent: list.length ? Math.round(correct / list.length * 100) : 100};
    };
    let lastSent = 0, sentFar = record.far;
    const sendWatch = force => {
      if (free || (!force && (Date.now() - lastSent < 15000 || record.far - sentFar < 5))) return;
      lastSent = Date.now(); sentFar = record.far;
      post({op: 'watch', type: typeId, lang: key, far: Math.round(record.far * 10) / 10, total: list.length});
    };
    if (!free) for (const id of unsent) post({op: 'answer', type: typeId, lang: key, q: id, r: record.a[id].r, far: record.far, total: list.length});
    if (!free && record.done && !server?.done) post({op: 'watch', type: typeId, lang: key, far: record.far, total: list.length, done: true});
    const tell = (name, detail) => window.dispatchEvent(new CustomEvent(name, {detail: {type: typeId, language, ...detail}}));
    return {
      engine, typeId, language, free, list, total: list.length,
      has: id => !!byId[id],
      question: id => byId[id]?.q,
      number: id => list.indexOf(byId[id]) + 1,
      answer,
      // First question still to get right; for a teacher, the first one still ahead of where they are.
      pending(now = 0) {
        const x = list.find(q => !cleared(q.id) && (!free || q.at >= now - 0.5));
        return x ? {id: x.id, at: x.at, atPause: x.atPause} : null;
      },
      atPause(part) { const x = list.find(q => q.part === part); return x ? x.id : null; },
      // On a first viewing the student may go only as far as they have watched.
      limit: () => free || record.done ? Infinity : record.far,
      reach(t) {
        // Seeking is held to this limit, so any time reached while playing has been watched.
        if (free || record.done || !(t > record.far)) return;
        record.far = t; save(); sendWatch(false);
      },
      done: () => !!record.done || previewDone,
      cleared: id => cleared(id),
      lastRight: id => lastRight[id],
      // Any answer: the first is saved and scored (record); later tries only decide whether the student may go on.
      attempt(id, response, ok) {
        if (!answer(id)) { this.record(id, response, ok); return {first: true, ok: !!ok}; }
        if (!cleared(id) && ok) {
          lastRight[id] = response;
          if (free) fixedNow[id] = true; else { record.c[id] = Date.now(); save(); }
        }
        return {first: false, ok: !!ok};
      },
      score,
      skip(id) { if (free && id != null) skipped[id] = true; },
      record(id, response, ok) {
        if (record.a[id] || tried[id] || !byId[id]) return answer(id); // one scored try only
        if (free) { tried[id] = {ok: !!ok, response}; return answer(id); }
        record.a[id] = {r: toFile(byId[id], response), ok: !!ok, at: Date.now()};
        save();
        post({op: 'answer', type: typeId, lang: key, q: id, r: record.a[id].r, far: record.far, total: list.length}).then(reply => {
          // The server marks the answer from the same question file; its mark is the one teachers see.
          if (reply && typeof reply.correct === 'boolean' && reply.correct !== record.a[id].ok) { record.a[id].ok = reply.correct; save(); }
        });
        tell('olv:video-question', {id, ok: !!ok, score: score()});
        return answer(id);
      },
      complete() {
        if (free) { previewDone = true; return; }
        if (record.done) return;
        record.done = Date.now(); record.far = Math.max(record.far, steps.at(-1).end); save();
        post({op: 'watch', type: typeId, lang: key, far: record.far, total: list.length, done: true});
        tell('olv:teachme-complete', {score: score()});
      },
    };
  }
  window.olvVideoQuiz = {load, watched, session, STORE};
})();
