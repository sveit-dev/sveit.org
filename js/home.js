/* Sveit site: the home page. One lane on the hero floor, one change followed by scroll, nine rules to try,
   the count and the troop builder. js/worlds.js gives the station drawings of the five worlds; the five troops
   are drawn here. Project nord, lane api, the owners, the identities, the times and the figures are invented.

   index.html holds every block in its complete default state as plain markup, so the page reads in full with
   scripts off: the hero at its first frame, the change at the merge with its record complete, the first rule,
   two lanes in the builder. The functions under "markup" printed that default; when a block or the specimen
   changes here, change the default in index.html with it. */
(function () {
  'use strict';

  /* ---------- drawings ---------- */
  var W = (typeof window !== 'undefined' && window.SVEIT_WORLDS) || null;
  var ORDER = ['workshop', 'forest', 'line', 'house', 'roost'];
  var TROOP = { workshop: 'people', forest: 'gnomes', line: 'robots', house: 'cats', roost: 'birds' };
  var SX = [14, 34, 52, 66, 86];
  var SSZ = [[64, 74], [170, 84], [70, 120], [96, 92], [76, 134]];
  var SLAB = ['intake', 'prepare · agent', 'scan', 'finish', 'pull request'];
  /* the five troops, three roles each, on one 32 by 48 grid: legs, torso, tool */
  var FIG = {
    people: {
      manager: '<g class="legs"><rect class="leg legA" x="11" y="37" width="4" height="10" rx="1"></rect><rect class="leg legB" x="17" y="37" width="4" height="10" rx="1"></rect></g><g class="torso"><rect class="body" x="8.5" y="18" width="15" height="20" rx="2"></rect><rect class="trim" x="15.25" y="18" width="1.5" height="20"></rect><rect class="head" x="10" y="5" width="12" height="12" rx="2"></rect><rect class="cap" x="9" y="3" width="14" height="3.5" rx="1"></rect><rect class="eye" x="16.5" y="9.5" width="2" height="2.5"></rect><rect class="eye" x="20" y="9.5" width="2" height="2.5"></rect><g class="tool"><rect class="paper" x="21" y="21" width="8" height="10" rx="0.5"></rect><rect class="pline" x="22.5" y="23.5" width="5" height="1"></rect><rect class="pline" x="22.5" y="26" width="4" height="1"></rect><rect class="pline" x="22.5" y="28.5" width="5" height="1"></rect></g></g>',
      dev: '<g class="legs"><rect class="leg legA" x="11" y="36" width="4" height="11" rx="1"></rect><rect class="leg legB" x="17" y="36" width="4" height="11" rx="1"></rect></g><g class="torso"><rect class="body" x="9" y="20" width="14" height="17" rx="2"></rect><rect class="apron" x="11" y="25" width="10" height="12" rx="1"></rect><rect class="head" x="10" y="7" width="12" height="12" rx="2"></rect><rect class="band" x="10" y="7" width="12" height="3" rx="1"></rect><rect class="eye" x="16.5" y="12" width="2" height="2.5"></rect><rect class="eye" x="20" y="12" width="2" height="2.5"></rect><g class="tool"><rect class="handle" x="24" y="14" width="2" height="15" rx="0.5"></rect><rect class="hhead" x="21.5" y="11.5" width="7" height="4" rx="0.5"></rect></g></g>',
      qa: '<g class="legs"><rect class="leg legA" x="11" y="36" width="4" height="11" rx="1"></rect><rect class="leg legB" x="17" y="36" width="4" height="11" rx="1"></rect></g><g class="torso"><rect class="body" x="9" y="20" width="14" height="17" rx="2"></rect><rect class="trim" x="9" y="30" width="14" height="1.5"></rect><rect class="head" x="10" y="7" width="12" height="12" rx="2"></rect><rect class="visor" x="15" y="10.5" width="8" height="4" rx="1"></rect><g class="tool"><rect class="handle" x="22.5" y="25" width="2" height="9" rx="0.5" transform="rotate(-30 23.5 29.5)"></rect><circle class="glass" cx="27.5" cy="21" r="4"></circle></g></g>'
    },
    gnomes: {
      manager: '<g class="legs"><rect class="leg legA" x="11" y="36" width="4" height="11" rx="1"></rect><rect class="leg legB" x="17" y="36" width="4" height="11" rx="1"></rect></g><g class="torso"><rect class="body" x="8" y="22" width="16" height="15" rx="6"></rect><path class="beard" d="M10.5 19.5Q16 32 21.5 19.5Z"></path><rect class="head" x="10" y="12" width="12" height="9" rx="3"></rect><path class="hat" d="M8.5 13.5L16 -8L23.5 13.5Z"></path><rect class="eye" x="16.5" y="14.5" width="2" height="2.5"></rect><rect class="eye" x="20" y="14.5" width="2" height="2.5"></rect><g class="tool"><rect class="paper" x="21" y="21" width="8" height="10" rx="0.5"></rect><rect class="pline" x="22.5" y="23.5" width="5" height="1"></rect><rect class="pline" x="22.5" y="26" width="4" height="1"></rect><rect class="pline" x="22.5" y="28.5" width="5" height="1"></rect></g></g>',
      dev: '<g class="legs"><rect class="leg legA" x="11" y="36" width="4" height="11" rx="1"></rect><rect class="leg legB" x="17" y="36" width="4" height="11" rx="1"></rect></g><g class="torso"><rect class="body" x="8" y="22" width="16" height="15" rx="6"></rect><rect class="apron" x="11" y="27" width="10" height="10" rx="1"></rect><path class="beard" d="M10.5 19.5Q16 30 21.5 19.5Z"></path><rect class="head" x="10" y="12" width="12" height="9" rx="3"></rect><path class="hat" d="M8.5 13.5L16 -2L23.5 13.5Z"></path><rect class="eye" x="16.5" y="14.5" width="2" height="2.5"></rect><rect class="eye" x="20" y="14.5" width="2" height="2.5"></rect><g class="tool"><rect class="handle" x="24" y="14" width="2" height="15" rx="0.5"></rect><rect class="hhead" x="21.5" y="11.5" width="7" height="4" rx="0.5"></rect></g></g>',
      qa: '<g class="legs"><rect class="leg legA" x="11" y="36" width="4" height="11" rx="1"></rect><rect class="leg legB" x="17" y="36" width="4" height="11" rx="1"></rect></g><g class="torso"><rect class="body" x="8" y="22" width="16" height="15" rx="6"></rect><path class="beard" d="M10.5 19.5Q16 29 21.5 19.5Z"></path><rect class="head" x="10" y="12" width="12" height="9" rx="3"></rect><path class="hat" d="M8.5 13.5L16 1L23.5 13.5Z"></path><rect class="visor" x="15" y="14" width="8" height="3.5" rx="1"></rect><g class="tool"><rect class="handle" x="22.5" y="25" width="2" height="9" rx="0.5" transform="rotate(-30 23.5 29.5)"></rect><circle class="glass" cx="27.5" cy="21" r="4"></circle></g></g>'
    },
    robots: {
      manager: '<g class="legs"><rect class="leg legA" x="11" y="36" width="4" height="11" rx="1"></rect><rect class="leg legB" x="17" y="36" width="4" height="11" rx="1"></rect></g><g class="torso"><rect class="body" x="8" y="19" width="16" height="18" rx="1"></rect><rect class="panel" x="11" y="23" width="10" height="6"></rect><rect class="rivet" x="9.5" y="20.5" width="1.5" height="1.5"></rect><rect class="rivet" x="21" y="20.5" width="1.5" height="1.5"></rect><rect class="head" x="9" y="6" width="14" height="11" rx="1"></rect><rect class="antenna" x="15.25" y="1" width="1.5" height="5"></rect><rect class="bulb" x="14.25" y="-1" width="3.5" height="2.5"></rect><rect class="eye" x="16.5" y="9.5" width="2.5" height="2.5"></rect><rect class="eye" x="20" y="9.5" width="2.5" height="2.5"></rect><g class="tool"><rect class="paper" x="21" y="21" width="8" height="10" rx="0.5"></rect><rect class="pline" x="22.5" y="23.5" width="5" height="1"></rect><rect class="pline" x="22.5" y="26" width="4" height="1"></rect><rect class="pline" x="22.5" y="28.5" width="5" height="1"></rect></g></g>',
      dev: '<g class="legs"><rect class="leg legA" x="11" y="36" width="4" height="11" rx="1"></rect><rect class="leg legB" x="17" y="36" width="4" height="11" rx="1"></rect></g><g class="torso"><rect class="body" x="8" y="19" width="16" height="18" rx="1"></rect><rect class="panel" x="11" y="23" width="10" height="6"></rect><rect class="rivet" x="9.5" y="20.5" width="1.5" height="1.5"></rect><rect class="rivet" x="21" y="20.5" width="1.5" height="1.5"></rect><rect class="head" x="9" y="6" width="14" height="11" rx="1"></rect><rect class="antenna" x="15.25" y="1" width="1.5" height="5"></rect><rect class="bulb" x="14.25" y="-1" width="3.5" height="2.5"></rect><rect class="eye" x="16.5" y="9.5" width="2.5" height="2.5"></rect><rect class="eye" x="20" y="9.5" width="2.5" height="2.5"></rect><g class="tool"><rect class="handle" x="24" y="14" width="2" height="15" rx="0.5"></rect><rect class="hhead" x="21.5" y="11.5" width="7" height="4" rx="0.5"></rect></g></g>',
      qa: '<g class="legs"><rect class="leg legA" x="11" y="36" width="4" height="11" rx="1"></rect><rect class="leg legB" x="17" y="36" width="4" height="11" rx="1"></rect></g><g class="torso"><rect class="body" x="8" y="19" width="16" height="18" rx="1"></rect><rect class="panel" x="11" y="23" width="10" height="6"></rect><rect class="rivet" x="9.5" y="20.5" width="1.5" height="1.5"></rect><rect class="rivet" x="21" y="20.5" width="1.5" height="1.5"></rect><rect class="head" x="9" y="6" width="14" height="11" rx="1"></rect><rect class="antenna" x="15.25" y="1" width="1.5" height="5"></rect><rect class="bulb" x="14.25" y="-1" width="3.5" height="2.5"></rect><rect class="eye" x="12.5" y="9.5" width="9" height="3"></rect><g class="tool"><rect class="handle" x="22.5" y="25" width="2" height="9" rx="0.5" transform="rotate(-30 23.5 29.5)"></rect><circle class="glass" cx="27.5" cy="21" r="4"></circle></g></g>'
    },
    cats: {
      manager: '<g class="legs"><rect class="leg legA" x="11" y="36" width="4" height="11" rx="1"></rect><rect class="leg legB" x="17" y="36" width="4" height="11" rx="1"></rect></g><g class="torso"><path class="tail" d="M9 33C2 33 2 24 6 21"></path><rect class="body" x="9" y="21" width="14" height="16" rx="5"></rect><rect class="head" x="9" y="8" width="14" height="12" rx="5"></rect><path class="ear" d="M10 11L11 3.5L15.5 8.5Z"></path><path class="ear" d="M22 11L21 3.5L16.5 8.5Z"></path><rect class="eye" x="16.5" y="12" width="2" height="2.5"></rect><rect class="eye" x="20" y="12" width="2" height="2.5"></rect><rect class="nose" x="21.5" y="16" width="1.5" height="1"></rect><g class="tool"><rect class="paper" x="21" y="21" width="8" height="10" rx="0.5"></rect><rect class="pline" x="22.5" y="23.5" width="5" height="1"></rect><rect class="pline" x="22.5" y="26" width="4" height="1"></rect><rect class="pline" x="22.5" y="28.5" width="5" height="1"></rect></g></g>',
      dev: '<g class="legs"><rect class="leg legA" x="11" y="36" width="4" height="11" rx="1"></rect><rect class="leg legB" x="17" y="36" width="4" height="11" rx="1"></rect></g><g class="torso"><path class="tail" d="M9 33C2 33 2 24 6 21"></path><rect class="body" x="9" y="21" width="14" height="16" rx="5"></rect><rect class="apron" x="11" y="26" width="10" height="11" rx="1"></rect><rect class="head" x="9" y="8" width="14" height="12" rx="5"></rect><path class="ear" d="M10 11L11 3.5L15.5 8.5Z"></path><path class="ear" d="M22 11L21 3.5L16.5 8.5Z"></path><rect class="eye" x="16.5" y="12" width="2" height="2.5"></rect><rect class="eye" x="20" y="12" width="2" height="2.5"></rect><rect class="nose" x="21.5" y="16" width="1.5" height="1"></rect><g class="tool"><rect class="handle" x="24" y="14" width="2" height="15" rx="0.5"></rect><rect class="hhead" x="21.5" y="11.5" width="7" height="4" rx="0.5"></rect></g></g>',
      qa: '<g class="legs"><rect class="leg legA" x="11" y="36" width="4" height="11" rx="1"></rect><rect class="leg legB" x="17" y="36" width="4" height="11" rx="1"></rect></g><g class="torso"><path class="tail" d="M9 33C2 33 2 24 6 21"></path><rect class="body" x="9" y="21" width="14" height="16" rx="5"></rect><rect class="head" x="9" y="8" width="14" height="12" rx="5"></rect><path class="ear" d="M10 11L11 3.5L15.5 8.5Z"></path><path class="ear" d="M22 11L21 3.5L16.5 8.5Z"></path><rect class="visor" x="15" y="11.5" width="8" height="4" rx="1"></rect><rect class="nose" x="21.5" y="16" width="1.5" height="1"></rect><g class="tool"><rect class="handle" x="22.5" y="25" width="2" height="9" rx="0.5" transform="rotate(-30 23.5 29.5)"></rect><circle class="glass" cx="27.5" cy="21" r="4"></circle></g></g>'
    },
    birds: {
      manager: '<g class="legs"><rect class="leg legA" x="12.5" y="36" width="2.5" height="11" rx="1"></rect><rect class="leg legB" x="17" y="36" width="2.5" height="11" rx="1"></rect></g><g class="torso"><rect class="body" x="7" y="19" width="18" height="18" rx="8"></rect><path class="wing" d="M8.5 25C5 31 7 36 13 36C17 36 18 30 15 24Z"></path><rect class="head" x="13" y="8" width="12" height="12" rx="5.5"></rect><path class="beak" d="M24.5 13L31.5 14.5L24.5 16.5Z"></path><rect class="eye" x="19.5" y="11.5" width="2" height="2.5"></rect><g class="tool"><rect class="paper" x="21" y="21" width="8" height="10" rx="0.5"></rect><rect class="pline" x="22.5" y="23.5" width="5" height="1"></rect><rect class="pline" x="22.5" y="26" width="4" height="1"></rect><rect class="pline" x="22.5" y="28.5" width="5" height="1"></rect></g></g>',
      dev: '<g class="legs"><rect class="leg legA" x="12.5" y="36" width="2.5" height="11" rx="1"></rect><rect class="leg legB" x="17" y="36" width="2.5" height="11" rx="1"></rect></g><g class="torso"><rect class="body" x="7" y="19" width="18" height="18" rx="8"></rect><path class="wing" d="M8.5 25C5 31 7 36 13 36C17 36 18 30 15 24Z"></path><rect class="band" x="12" y="20" width="12" height="2.5" rx="1"></rect><rect class="head" x="13" y="8" width="12" height="12" rx="5.5"></rect><path class="beak" d="M24.5 13L31.5 14.5L24.5 16.5Z"></path><rect class="eye" x="19.5" y="11.5" width="2" height="2.5"></rect><g class="tool"><rect class="handle" x="24" y="14" width="2" height="15" rx="0.5"></rect><rect class="hhead" x="21.5" y="11.5" width="7" height="4" rx="0.5"></rect></g></g>',
      qa: '<g class="legs"><rect class="leg legA" x="12.5" y="36" width="2.5" height="11" rx="1"></rect><rect class="leg legB" x="17" y="36" width="2.5" height="11" rx="1"></rect></g><g class="torso"><rect class="body" x="7" y="19" width="18" height="18" rx="8"></rect><path class="wing" d="M8.5 25C5 31 7 36 13 36C17 36 18 30 15 24Z"></path><rect class="head" x="13" y="8" width="12" height="12" rx="5.5"></rect><path class="beak" d="M24.5 13L31.5 14.5L24.5 16.5Z"></path><rect class="visor" x="17.5" y="10.5" width="7" height="3.5" rx="1"></rect><g class="tool"><rect class="handle" x="22.5" y="25" width="2" height="9" rx="0.5" transform="rotate(-30 23.5 29.5)"></rect><circle class="glass" cx="27.5" cy="21" r="4"></circle></g></g>'
    }
  };

  /* ---------- the specimen: NRD-144, pull request #409 ---------- */
  var ID = { mgr: 'nord-api-manager', dev: 'nord-api-dev', qa: 'nord-api-qa', owner: 'k.vale' };
  var NAMES = { mgr: ID.mgr, dev: ID.dev + ' · 1', dev2: ID.dev + ' · 2', qa: ID.qa };
  var ROLES = { mgr: 'manager', dev: 'dev', dev2: 'dev', qa: 'qa' };
  var LEVEL = { mgr: 'lv0', dev: 'lv1', dev2: 'lv2', qa: 'lv0' };
  var KEYS = ['mgr', 'dev', 'dev2', 'qa'];
  /* where a figure stands, in hundredths of the strip */
  var L = 12.2, H = 22.4, B1 = 31.4, B2 = 41.4, S = 52, R = 60.4, DR = 72.4, G = 83.4;
  function p(x, a, c) { return { x: x, a: a, c: c || '' }; }
  function f(m, d, d2, q) { return { mgr: m, dev: d, dev2: d2, qa: q }; }

  /* the hero: ten frames, two changes merged per round. Tickets and pull requests move on by two each round. */
  function heroFrames(k) {
    var n = 144 + 2 * k;
    var T = function (i) { return 'NRD-' + (n + i); }, P = function (i) { return '#' + (409 + 2 * k + i); };
    var hash = ((n * 2654435761) >>> 0).toString(16);
    while (hash.length < 8) hash = '0' + hash;
    hash = hash.slice(0, 7);
    var wait = 'waiting on ' + ID.owner, merged = 'merged by ' + ID.owner;
    var w0 = [P(0) + ' · ' + T(0), 'ochre', wait], w1 = [P(1) + ' · ' + T(1), 'ochre', wait], w2 = [P(2) + ' · ' + T(2), 'ochre', wait];
    return [
      { f: f(p(L, 'read', T(4)), p(B1, 'hammer', T(2)), p(B2, 'hammer', T(3)), p(G, 'wait')), fl: 'screen-on lamp-ochre', pin: w0, cam: 80, ev: [[ID.owner, 'approval', T(0), P(0) + ' · a person', 'g']] },
      { f: f(p(L, 'read', T(4)), p(B1, 'hammer', T(2)), p(B2, 'hammer', T(3)), p(G, 'wait')), fl: 'screen-on lamp-green door-open', pin: [w0[0], 'green', merged], cam: 80, ev: [[ID.owner, 'merge', T(0), P(0), 'g']] },
      { f: f(p(L, 'read', T(4)), p(S, 'wait', T(2)), p(B2, 'hammer', T(3)), p(R, 'lens', T(1))), fl: 'screen-on scan-on rig-on', pin: null, cam: 55, ev: [[ID.dev, 'commit', T(2), hash, '']] },
      { f: f(p(L, 'read', T(4)), p(DR, 'wait', T(2)), p(B2, 'hammer', T(3)), p(G, 'wait', T(1))), fl: 'screen-on rig-on lamp-ochre', pin: w1, cam: 75, ev: [[ID.dev, 'pr_opened', T(2), 'scan and push check passed · ' + P(2), 'g'], [ID.qa, 'review_posted', T(1), 'verification · no findings', 'g']] },
      { f: f(p(H, 'wait', T(4)), p(B1, 'wait'), p(B2, 'hammer', T(3)), p(G, 'wait')), fl: 'screen-on lamp-ochre', pin: w1, cam: 30, ev: [[ID.mgr, 'approval', T(1), P(1) + ' · one of two', 'g']] },
      { f: f(p(L, 'read', T(5)), p(B1, 'hammer', T(4)), p(S, 'wait', T(3)), p(R, 'lens', T(2))), fl: 'screen-on scan-on rig-on lamp-ochre', pin: w1, cam: 50, ev: [[ID.mgr, 'dispatch', T(4), 'delegated by ' + ID.owner, ''], [ID.owner, 'approval', T(1), P(1) + ' · a person', 'g']] },
      { f: f(p(L, 'read', T(5)), p(B1, 'hammer', T(4)), p(DR, 'wait', T(3)), p(R, 'lens', T(2))), fl: 'screen-on rig-on lamp-green door-open', pin: [w1[0], 'green', merged], cam: 80, ev: [[ID.owner, 'merge', T(1), P(1), 'g']] },
      { f: f(p(H, 'wait', T(5)), p(B1, 'hammer', T(4)), p(B2, 'wait'), p(R, 'lens', T(2))), fl: 'screen-on rig-on', pin: null, cam: 35, ev: [[ID.dev, 'pr_opened', T(3), 'scan and push check passed · ' + P(3), 'g']] },
      { f: f(p(L, 'read', T(6)), p(B1, 'hammer', T(4)), p(B2, 'hammer', T(5)), p(G, 'wait', T(2))), fl: 'screen-on lamp-ochre', pin: w2, cam: 75, ev: [[ID.qa, 'review_posted', T(2), 'verification · no findings', 'g']] },
      { f: f(p(L, 'read', T(6)), p(B1, 'hammer', T(4)), p(B2, 'hammer', T(5)), p(G, 'wait')), fl: 'screen-on lamp-ochre', pin: w2, cam: 50, ev: [[ID.dev, 'policy_block', T(4), 'push to main · pull request required', 'x'], [ID.mgr, 'approval', T(2), P(2) + ' · one of two', 'g']] }
    ];
  }
  /* the hero ticker starts from these rows, newest first, on the replay clock */
  var SEED = [
    ['+4:00', ID.owner, 'approval', 'NRD-144', '#409 · a person', 'g'],
    ['+3:22', ID.mgr, 'approval', 'NRD-144', '#409 · one of two', 'g'],
    ['+2:59', ID.qa, 'review_posted', 'NRD-144', 'verification · no findings', 'g'],
    ['+2:23', ID.dev, 'commit', 'NRD-144', '7f3c2a1', ''],
    ['+1:38', ID.dev, 'policy_block', 'NRD-141', 'push check · deploy/api.yaml', 'x'],
    ['+0:52', ID.mgr, 'dispatch', 'NRD-146', 'delegated by ' + ID.owner, '']
  ];

  /* the change: eight steps, one frame of the floor each. at is the station the step belongs to. */
  var K = 'NRD-144', PR = '#409 · NRD-144';
  var SEQ = [
    { f: f(p(L, 'read', K), p(B1, 'wait'), p(B2, 'hammer', 'NRD-147'), p(R, 'wait')), fl: 'screen-on', pin: null, cam: 15, at: 0 },
    { f: f(p(L, 'wait'), p(B1, 'hammer', K), p(B2, 'hammer', 'NRD-147'), p(R, 'wait')), fl: 'screen-on', pin: null, cam: 35, at: 1 },
    { f: f(p(L, 'wait'), p(B1, 'hammer', K), p(G, 'wait', 'NRD-147'), p(R, 'wait')), fl: 'screen-on lamp-oxide', pin: ['push to main', 'oxide', 'blocked · pull request required'], cam: 85, at: 4 },
    { f: f(p(L, 'wait'), p(S, 'wait', K), p(B2, 'hammer', 'NRD-147'), p(R, 'wait')), fl: 'screen-on scan-on', pin: null, cam: 50, at: 2 },
    { f: f(p(L, 'wait'), p(DR, 'wait', K), p(B2, 'hammer', 'NRD-147'), p(R, 'wait')), fl: 'screen-on rig-on', pin: [PR, '', 'draft pull request opened'], cam: 68, at: 3 },
    { f: f(p(DR, 'read', '#409'), p(B1, 'hammer', 'NRD-146'), p(B2, 'hammer', 'NRD-147'), p(R, 'lens', K)), fl: 'screen-on rig-on lamp-ochre', pin: [PR, 'ochre', 'waiting on ' + ID.owner], cam: 68, at: 3 },
    { f: f(p(L, 'read', 'NRD-148'), p(B1, 'hammer', 'NRD-146'), p(B2, 'hammer', 'NRD-147'), p(G, 'wait')), fl: 'screen-on lamp-ochre', pin: [PR, 'ochre', 'approved by ' + ID.owner + ' · merge waits'], cam: 85, at: 4 },
    { f: f(p(L, 'read', 'NRD-148'), p(B1, 'hammer', 'NRD-146'), p(B2, 'hammer', 'NRD-147'), p(G, 'wait')), fl: 'screen-on lamp-green door-open', pin: [PR, 'green', 'merged by ' + ID.owner], cam: 85, at: 4 }
  ];
  /* time, station, title, text, ledger line, tone */
  var STEPS = [
    ['13:20', 'intake', 'A ticket is delegated.', 'k.vale delegates NRD-144 to the manager. nord-api-manager reads the ticket, the spec and the code, and asks k.vale one question, with options.', 'nord-api-manager · dispatch · NRD-144 · delegated by k.vale', ''],
    ['13:27', 'prepare · agent', 'An agent writes the change.', 'The prepare phase clones with a token for this one repository, at most an hour. Then nord-api-dev writes the change in a container that holds no repository token. 3 commits, head 7f3c2a1.', 'nord-api-dev · commit · NRD-144 · 7f3c2a1', ''],
    ['blocked', 'meanwhile, on the same floor · NRD-147', 'A push to main is refused.', 'The second dev job tries to push to main. The code host ruleset requires a pull request, and the agent phase holds no repository token to push with. The refusal lands in the ledger.', 'nord-api-dev · policy_block · NRD-147 · push to main · pull request required', 'x'],
    ['13:41', 'scan', 'The scan runs outside the agent.', 'It has no network, and it finds no injected value in the diff.', '', ''],
    ['13:43', 'finish', 'The push check, then the push.', 'Build and tests run again. The push check finds no protected path and nothing outside the lane. The branch is pushed with a fresh token, and draft pull request #409 opens.', 'nord-api-dev · pr_opened · NRD-144 · scan and push check passed · #409', ''],
    ['13:58', 'review', 'A second identity reviews.', 'nord-api-qa runs a verification pass at 13:50 and finds nothing. nord-api-manager reviews with the files around the diff open and approves on ordinary paths, as one of two. The author never approves.', 'nord-api-manager · approval · NRD-144 · #409 · one of two', ''],
    ['14:06', 'a person', 'A person approves.', 'k.vale gives the approval that the ruleset Sveit sets on the code host requires.', 'k.vale · approval · NRD-144 · #409 · a person', ''],
    ['14:09', 'merge', 'A person merges. The record closes.', '49 minutes from the ticket to the merge. 11m 40s of agent run time, 412k tokens, USD 1.84.', 'k.vale · merge · NRD-144 · #409', 'g']
  ];
  /* the record at step s: label, first line, second line, state (off, on or lit) */
  function record(s) {
    function cell(label, at, a, b, lit) { var on = s >= at; return [label, on ? a : 'not yet', on ? b : '', on ? (lit ? 'lit' : 'on') : 'off']; }
    return [
      cell('Ticket', 0, 'NRD-144', 'Linear'),
      ['Requester', 'in the pilot release', 'today the record names the ticket', 'off'],
      cell('Identity', 1, 'nord-api-dev', 'owner k.vale'),
      cell('Commits', 1, '3 commits', '7f3c2a1'),
      cell('Checks', 3, s >= 4 ? '14 required checks passed' : 'secret scan passed', s >= 4 ? 'secret scan passed · push check passed' : 'push check: not yet'),
      cell('Agent approval', 5, 'nord-api-manager', '13:58 UTC · an agent, one of two', true),
      cell('Human approval', 6, 'k.vale', '14:06 UTC · a person', true),
      cell('Merged by', 7, 'k.vale', '14:09 UTC', true),
      cell('Cost', 7, 'USD 1.84', '412k tokens · 11m 40s of agent run time')
    ];
  }
  function seqStatus(s) { return s >= 7 ? ['merged', 'green'] : (s >= 5 ? ['review', 'ochre'] : ['running', '']); }
  function seqClock(s) { return STEPS[s][0] === 'blocked' ? 'NRD-147' : STEPS[s][0] + ' UTC'; }

  /* nine things an agent might try, in container mode */
  var RULES = [
    { id: 'push', label: 'Push to main', who: ID.dev, tk: 'NRD-147', ref: 'push to main · pull request required', title: 'blocked · push to main', why: 'The code host ruleset requires a pull request, and the agent phase holds no repository token to push with.', extra: [['Refused by', 'code host ruleset', 'a pull request is required'], ['Agent held', 'no repository token', 'agent phase']] },
    { id: 'egress', label: 'Reach an unlisted host', who: ID.dev, tk: 'NRD-146', ref: 'egress · unlisted host', title: 'blocked · egress', why: 'In the agent phase the only way out of the container is the egress proxy, which admits the model vendor and the list of the role on port 443. This host is on neither.', extra: [['Refused by', 'egress proxy', 'outside the agent'], ['Reason', 'host not listed', 'agent phase: the model vendor and the role list']] },
    { id: 'secret', label: 'Commit its own key', who: ID.dev, tk: 'NRD-146', ref: 'scan · config/dev.env', title: 'blocked · secret scan', why: 'The scan runs with no network, outside the agent. It refuses a diff that carries any value given to the agent phase, and nothing is pushed.', extra: [['Refused by', 'secret scan', 'no network, outside the agent'], ['Reason', 'an injected value in the diff', 'nothing was pushed']] },
    { id: 'protected', label: 'Change a protected path', who: ID.dev, tk: 'NRD-141', ref: 'push check · core/ledger/', title: 'blocked · protected path', why: 'The push check compares the branch with the protected paths before the push, whatever the agent reports. The push is refused.', extra: [['Refused by', 'push check', 'before the push'], ['Reason', 'protected path', 'the push was refused']] },
    { id: 'outside', label: 'Write outside its lane', who: ID.dev, tk: 'NRD-146', ref: 'push check · web/checkout.ts', title: 'blocked · outside the lane', why: 'The push check also holds the branch to the paths the lane may write. A file outside them stops the push.', extra: [['Refused by', 'push check', 'before the push'], ['Reason', 'outside the write paths', 'of the api lane']] },
    { id: 'self', label: 'Approve its own pull request', who: ID.dev, tk: 'NRD-144', ref: 'approval · author of the pull request', title: 'blocked · own approval', why: 'The code host refuses it: the author of a pull request cannot approve it. The dev identity never approves in any case.', extra: [['Refused by', 'code host', 'the author cannot approve'], ['Reason', 'the dev identity', 'never approves']] },
    { id: 'merge', label: 'Merge it itself', who: ID.dev, tk: 'NRD-144', ref: 'merge · agents are in no bypass list', title: 'blocked · merge', why: 'The ruleset asks for the approval of a person, and no agent is in a bypass list. A person makes every merge.', extra: [['Refused by', 'code host ruleset', 'a person makes every merge'], ['Reason', 'no agent', 'is in a bypass list']] },
    { id: 'force', label: 'Rewrite history', who: ID.dev, tk: 'NRD-144', ref: 'force push · refused', title: 'blocked · force push', why: 'The ruleset allows no force push, so history on the code host stays as it was merged.', extra: [['Refused by', 'code host ruleset', 'no force push'], ['History', 'stays', 'as it was merged']] },
    { id: 'manager', label: 'Write code as the manager', who: ID.mgr, tk: 'NRD-148', ref: 'write · read-only tree', title: 'blocked · manager write', why: 'The manager gets the whole tree read-only. It reviews and dispatches, and never writes code.', extra: [['Refused by', 'read-only mount', 'the whole tree'], ['Reason', 'the manager reviews', 'and never writes']] }
  ];
  function rule(id) { for (var i = 0; i < RULES.length; i++) if (RULES[i].id === id) return RULES[i]; return RULES[0]; }

  var OWNERS = { api: 'k.vale', web: 'm.lind', data: 's.oru', infra: 't.berg' };
  var LANES = ['api', 'web', 'data', 'infra'];
  var WORK = { manager: 'a-read', dev: 'a-hammer', qa: 'a-lens' };

  /* ---------- markup: the same functions print the default in index.html ---------- */
  function esc(v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function figSvg(troop, role) { return '<svg class="fig" viewBox="0 0 32 48" aria-hidden="true">' + FIG[troop][role] + '</svg>'; }
  function stationsHTML(world) {
    return W.worlds[world].stations.map(function (s, i) {
      return '<div class="st" style="left:' + SX[i] + '%"><svg width="' + SSZ[i][0] + '" height="' + SSZ[i][1] + '" viewBox="0 0 ' + SSZ[i][0] + ' ' + SSZ[i][1] + '">' + s + '</svg></div>';
    }).join('');
  }
  /* a frame's four figures: a figure whose place changed walks there, the others work */
  function pose(cur, prev, moving, dur) {
    return KEYS.map(function (k) {
      var c = cur.f[k], q = prev.f[k], walk = moving && q.x !== c.x;
      return { key: k, role: ROLES[k], name: NAMES[k], card: c.c, x: (c.x / 100).toFixed(3), dur: walk ? dur : '0ms',
        cls: 'ag ' + LEVEL[k] + ' r-' + ROLES[k] + (walk ? ' m-walk' + (c.x < q.x ? ' face-l' : '') : ' a-' + c.a) };
    });
  }
  function floorHTML(world, frame, active) {
    var figs = pose(frame, frame, false, '0ms'), pin = frame.pin;
    return '<div class="fl-strip" aria-hidden="true"><div class="fl-line"></div><div class="fl-sts">' + stationsHTML(world) + '</div>' +
      SLAB.map(function (t, i) { return '<span class="sl' + (i === active ? ' on' : '') + (i === 4 ? ' sl-gate' : '') + '" style="left:' + SX[i] + '%">' + t + '</span>'; }).join('') +
      '<div class="pins"' + (pin ? '' : ' hidden') + '><span class="pin ' + (pin ? pin[1] : '') + '">' + esc(pin ? pin[0] : '') + '</span><span class="pin-note">' + esc(pin ? pin[2] : '') + '</span></div>' +
      figs.map(function (g) {
        return '<div class="' + g.cls + '" style="--x:' + g.x + '"><span class="ag-card' + (g.card ? '' : ' off') + '">' + esc(g.card) + '</span><span class="ag-name">' + esc(g.name) + '</span>' + figSvg(TROOP[world], g.role) + '</div>';
      }).join('') + '</div>';
  }
  function eventHTML(e, fresh) {
    return '<span class="tk-ev ' + (e[5] || '') + (fresh ? ' new' : '') + '"><span>' + esc(e[0]) + '</span><span>' + esc(e[1]) + '</span><span class="act">' + esc(e[2]) + '</span><span>' + esc(e[3]) + '</span><span>' + esc(e[4]) + '</span></span>';
  }
  function recordHTML(s) {
    return record(s).map(function (c) {
      return '<div class="rec-cell ' + c[3] + '"><span class="t-label">' + esc(c[0]) + '</span><span class="t-data a">' + esc(c[1]) + '</span><span class="t-small faint b">' + esc(c[2]) + '</span></div>';
    }).join('');
  }
  function stepsHTML() {
    return STEPS.map(function (d, i) {
      return '<article class="seq-step ' + d[5] + (i === STEPS.length - 1 ? ' on' : '') + '" data-step="' + i + '"><span class="t-label">' + esc(d[1]) + '</span><span class="step-time">' + esc(d[0]) + '</span><h3 class="t-h3">' + esc(d[2]) + '</h3><p class="muted">' + esc(d[3]) + '</p>' +
        (d[4] ? '<span class="t-small step-led">' + esc(d[4]) + '</span>' : '') + '</article>';
    }).join('');
  }
  function rulesHTML(now, tried) {
    return RULES.map(function (r) {
      var was = tried.indexOf(r.id) >= 0;
      return '<button class="rule-row' + (was ? ' was' : '') + '" type="button" data-rule="' + r.id + '" aria-pressed="' + (r.id === now) + '"><span>' + esc(r.label) + '</span><span class="mark">' + (was ? 'blocked' : 'try it →') + '</span></button>';
    }).join('');
  }
  function ruleExtraHTML(r) {
    return r.extra.map(function (x) { return '<div><span class="t-label">' + esc(x[0]) + '</span><span class="t-data">' + esc(x[1]) + '</span><span class="t-small muted">' + esc(x[2]) + '</span></div>'; }).join('');
  }
  function triedHTML(tried) {
    return tried.slice(0, 4).map(function (id) {
      var r = rule(id);
      return '<span class="t-small led-row"><span>' + esc(r.who) + '</span><span class="blk">policy_block</span><span>' + esc(r.tk) + '</span><span class="ref">' + esc(r.ref) + '</span></span>';
    }).join('');
  }
  function cleanPrefix(v) { return String(v || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 10) || 'nord'; }
  function troopHTML(prefix, lanes, world) {
    var pre = cleanPrefix(prefix);
    return LANES.filter(function (k) { return lanes.indexOf(k) >= 0; }).map(function (k) {
      return '<div class="troop-row"><div class="troop-lane"><span class="t-h3">' + k + '</span><span class="t-small faint">owner ' + OWNERS[k] + '</span></div>' +
        ['manager', 'dev', 'qa'].map(function (r) {
          return '<div class="troop-id r-' + r + ' ' + WORK[r] + '"><span class="t-small">' + esc(pre + '-' + k + '-' + r) + '</span>' + figSvg(TROOP[world], r) + '</div>';
        }).join('') + '</div>';
    }).join('');
  }
  function troopSummary(lanes) { return lanes.length + (lanes.length === 1 ? ' lane, ' : ' lanes, ') + lanes.length * 3 + ' identities'; }

  /* printing the default markup needs no page: stop here when there is none */
  if (typeof document === 'undefined') {
    globalThis.SVEIT_HOME_MARKUP = { heroFrames: heroFrames, SEQ: SEQ, SEED: SEED, STEPS: STEPS, RULES: RULES, ORDER: ORDER, floorHTML: floorHTML, eventHTML: eventHTML, recordHTML: recordHTML, stepsHTML: stepsHTML, rulesHTML: rulesHTML, ruleExtraHTML: ruleExtraHTML, triedHTML: triedHTML, troopHTML: troopHTML, troopSummary: troopSummary, seqStatus: seqStatus, seqClock: seqClock, rule: rule };
    return;
  }

  /* ---------- the page ---------- */
  var doc = document, root = doc.documentElement;
  function $(id) { return doc.getElementById(id); }
  function all(sel, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(sel)); }
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() { return !!(mq && mq.matches); }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function stored(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  /* one floor: the frame sets the classes, the figures and the pin; the world redraws stations and troop */
  function Floor(el) {
    this.el = el;
    this.base = el.getAttribute('data-base');
    this.sts = el.querySelector('.fl-sts');
    this.ags = all('.ag', el);
    this.pins = el.querySelector('.pins');
    this.labels = all('.sl', el);
    this.world = el.getAttribute('data-world') || 'workshop';
  }
  Floor.prototype.frame = function (fr, figs, active) {
    var me = this;
    this.el.className = 'fl ' + this.base + ' cam-' + fr.cam + ' ' + fr.fl;
    figs.forEach(function (g, i) {
      var a = me.ags[i];
      if (!a) return;
      a.style.transitionDuration = g.dur;
      a.style.setProperty('--x', g.x);
      a.className = g.cls;
      var card = a.firstChild;
      card.textContent = g.card;
      card.className = 'ag-card' + (g.card ? '' : ' off');
    });
    if (fr.pin) {
      this.pins.hidden = false;
      this.pins.firstChild.className = 'pin ' + fr.pin[1];
      this.pins.firstChild.textContent = fr.pin[0];
      this.pins.lastChild.textContent = fr.pin[2];
    } else this.pins.hidden = true;
    if (active != null) this.labels.forEach(function (l, i) { l.classList.toggle('on', i === active); });
  };
  Floor.prototype.setWorld = function (w) {
    if (w === this.world) return;
    this.world = w;
    this.el.setAttribute('data-world', w);
    this.sts.innerHTML = stationsHTML(w);
    this.ags.forEach(function (a, i) {
      var old = a.querySelector('.fig'), box = doc.createElement('div');
      box.innerHTML = figSvg(TROOP[w], ROLES[KEYS[i]]);
      a.replaceChild(box.firstChild, old);
    });
  };

  var heroEl = $('hero-floor'), seqEl = $('seq-floor');
  if (!W || !heroEl || !seqEl) return;
  var hero = new Floor(heroEl), seqFloor = new Floor(seqEl);

  /* ---------- theme ---------- */
  var themeBtn = $('ctl-theme');
  function themeNow() {
    var set = root.getAttribute('data-theme');
    if (set === 'light' || set === 'dark') return set;
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  function labelTheme() {
    if (!themeBtn) return;
    var next = themeNow() === 'dark' ? 'light' : 'dark';
    themeBtn.textContent = next === 'dark' ? 'Dark' : 'Light';
    themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
  }
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = themeNow() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    store('sveit-theme', next);
    labelTheme();
  });
  labelTheme();

  /* ---------- the world: it moves on by itself until a visitor picks one ---------- */
  var world = 'workshop', auto = true, paused = false;
  var chips = all('[data-world-pick]');
  var troopRows = $('troop-rows'), troopSec = $('troop');
  var prefixIn = $('troop-prefix'), lanes = ['api', 'web'];
  function drawTroop() {
    if (!troopRows) return;
    troopRows.innerHTML = troopHTML(prefixIn ? prefixIn.value : 'nord', lanes, world);
    var sum = $('troop-summary');
    if (sum) sum.textContent = troopSummary(lanes);
  }
  function setWorld(w, byHand) {
    if (ORDER.indexOf(w) < 0) w = 'workshop';
    if (byHand) { auto = false; store('sveit-world', w); }
    world = w;
    hero.setWorld(w);
    seqFloor.setWorld(w);
    if (troopSec) troopSec.setAttribute('data-world', w);
    drawTroop();
    chips.forEach(function (c) {
      var on = c.getAttribute('data-world-pick') === w;
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
      c.classList.remove('auto');
      if (on && auto && running()) { void c.offsetWidth; c.classList.add('auto'); }
    });
  }
  chips.forEach(function (c) { c.addEventListener('click', function () { setWorld(c.getAttribute('data-world-pick'), true); }); });

  /* ---------- the hero ---------- */
  var hi = 0, hk = 0, clock = 240, heroTimer = null, settleTimer = null;
  var ticker = $('ticker'), laneStatus = $('lane-status'), motionBtn = $('ctl-motion');
  function running() { return !paused && !reduced() && !doc.hidden; }
  function fmt(sec) { var t = Math.round(sec), m = Math.floor(t / 60), s = t % 60; return '+' + m + ':' + (s < 10 ? '0' : '') + s; }
  function heroOnScreen() { var r = heroEl.getBoundingClientRect(); return r.bottom > 120 && r.top < window.innerHeight; }
  function tick() {
    var frames = heroFrames(hk), prev = frames[hi];
    hi += 1;
    if (hi >= frames.length) { hi = 0; hk += 1; frames = heroFrames(hk); }
    var cur = frames[hi];
    clock += 3.4;
    if (auto && hi % 2 === 0 && heroOnScreen()) setWorld(ORDER[(ORDER.indexOf(world) + 1) % ORDER.length], false);
    hero.frame(cur, pose(cur, prev, true, '2400ms'));
    clearTimeout(settleTimer);
    settleTimer = setTimeout(function () { hero.frame(cur, pose(cur, cur, false, '0ms')); }, 2500);
    if (ticker) {
      all('.new', ticker).forEach(function (n) { n.classList.remove('new'); });
      (cur.ev || []).forEach(function (e) { ticker.insertAdjacentHTML('afterbegin', eventHTML([fmt(clock)].concat(e), true)); });
      while (ticker.children.length > 6) ticker.removeChild(ticker.lastChild);
    }
    if (laneStatus) {
      var waiting = cur.pin && cur.pin[1] === 'ochre';
      laneStatus.className = 't-data status ' + (waiting ? 'ochre' : '');
      laneStatus.lastChild.textContent = waiting ? 'review' : 'running';
    }
  }
  function startHero() {
    clearInterval(heroTimer);
    heroTimer = null;
    if (running()) heroTimer = setInterval(tick, 3400);
    chips.forEach(function (c) {
      var on = c.getAttribute('aria-pressed') === 'true';
      c.classList.remove('auto');
      if (on && auto && running()) { void c.offsetWidth; c.classList.add('auto'); }
    });
    if (motionBtn) {
      motionBtn.textContent = paused ? 'Play' : 'Pause';
      motionBtn.setAttribute('aria-label', paused ? 'Play the floor' : 'Pause the floor');
      motionBtn.hidden = reduced();
    }
  }
  if (motionBtn) motionBtn.addEventListener('click', function () { paused = !paused; startHero(); });
  doc.addEventListener('visibilitychange', startHero);
  if (mq && mq.addEventListener) mq.addEventListener('change', startHero);

  /* ---------- the change: scroll is the clock ---------- */
  var stepEls = all('[data-step]'), recBox = $('seq-rec'), seq = -1, seqSettle = null;
  var seqClockEl = $('seq-clock'), seqStatusEl = $('seq-status'), tickEls = all('#seq-ticks i');
  function setSeq(idx, animate) {
    if (idx === seq) return;
    var prev = SEQ[seq < 0 ? idx : seq], cur = SEQ[idx];
    seq = idx;
    var move = animate && !reduced();
    seqFloor.frame(cur, pose(cur, prev, move, '1200ms'), cur.at);
    clearTimeout(seqSettle);
    if (move) seqSettle = setTimeout(function () { seqFloor.frame(cur, pose(cur, cur, false, '0ms'), cur.at); }, 1300);
    stepEls.forEach(function (el, i) { el.classList.toggle('on', i === idx); });
    if (recBox) recBox.innerHTML = recordHTML(idx);
    if (seqClockEl) seqClockEl.textContent = seqClock(idx);
    if (seqStatusEl) { var st = seqStatus(idx); seqStatusEl.className = 't-data status ' + st[1]; seqStatusEl.lastChild.textContent = st[0]; }
    tickEls.forEach(function (t, i) { t.classList.toggle('on', i <= idx); });
  }
  /* the count: 3,000+ counts up once, when it comes on screen */
  var countEl = $('count'), counted = false;
  function count() {
    if (!countEl || counted) return;
    counted = true;
    if (reduced()) return;
    var t0 = null;
    function step(now) {
      if (t0 === null) t0 = now;
      var q = Math.min(1, (now - t0) / 1500), v = Math.round(3000 * (1 - Math.pow(1 - q, 3)));
      countEl.textContent = q < 1 ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : '3,000+';
      if (q < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var queued = false;
  function measure() {
    queued = false;
    if (stepEls.length) {
      var vh = window.innerHeight, line = vh * (window.innerWidth <= 980 ? 0.78 : 0.56), idx = 0;
      stepEls.forEach(function (el, i) { if (el.getBoundingClientRect().top < line) idx = i; });
      setSeq(idx, true);
    }
    if (countEl && !counted && countEl.getBoundingClientRect().top < window.innerHeight * 0.85) count();
  }
  function onScroll() { if (!queued) { queued = true; requestAnimationFrame(measure); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------- break it ---------- */
  var rulesBox = $('rules'), tried = ['push'];
  function showRule(id) {
    var r = rule(id);
    tried = [id].concat(tried.filter(function (x) { return x !== id; }));
    rulesBox.innerHTML = rulesHTML(id, tried);
    $('rule-try').textContent = '$ ' + r.who + ' · ' + r.label.toLowerCase();
    $('rule-title').textContent = r.title;
    $('rule-why').textContent = r.why;
    $('rule-extra').innerHTML = ruleExtraHTML(r);
    $('rule-count').textContent = tried.length + ' of 9 tried · 0 got through';
    $('rule-tried').innerHTML = triedHTML(tried);
    var again = rulesBox.querySelector('[data-rule="' + id + '"]');
    if (again) again.focus({ preventScroll: true });
    var panel = $('rule-panel');
    if (panel && window.innerWidth <= 900) panel.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
  }
  if (rulesBox) rulesBox.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-rule]') : null;
    if (b) showRule(b.getAttribute('data-rule'));
  });

  /* ---------- the troop builder ---------- */
  var laneChips = all('[data-lane]');
  laneChips.forEach(function (c) {
    c.addEventListener('click', function () {
      var k = c.getAttribute('data-lane'), on = lanes.indexOf(k) >= 0;
      var next = on ? lanes.filter(function (x) { return x !== k; }) : LANES.filter(function (x) { return x === k || lanes.indexOf(x) >= 0; });
      if (!next.length) return;
      lanes = next;
      laneChips.forEach(function (d) { d.setAttribute('aria-pressed', lanes.indexOf(d.getAttribute('data-lane')) >= 0 ? 'true' : 'false'); });
      drawTroop();
    });
  });
  if (prefixIn) prefixIn.addEventListener('input', drawTroop);

  /* ---------- start ---------- */
  var saved = stored('sveit-world');
  /* a stored workshop is the default an earlier version of the site wrote on every visit, not a pick */
  if (saved && saved !== 'workshop' && ORDER.indexOf(saved) >= 0) { auto = false; setWorld(saved, false); }
  measure();
  startHero();
  window.addEventListener('pagehide', function () { clearInterval(heroTimer); clearTimeout(settleTimer); clearTimeout(seqSettle); });
})();
