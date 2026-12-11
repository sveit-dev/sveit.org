/* Sveit site: the blocks under the hero. No build step.
   The markup in index.html carries {{holes}}, data-if and <template data-for>; the small binder at the foot of
   this file fills them from Component.renderVals() and keeps the elements in place, so transitions hold.
   Project nord, lane api, the owners and every figure in the specimens are invented. */
(function () {
  'use strict';
  var root = document.getElementById('blocks');
  if (!root) return;

  var schedule = function () {};
  function Base() { this.props = {}; this.state = {}; }
  Base.prototype.setState = function (patch) {
    this.state = Object.assign({}, this.state, patch);
    schedule();
  };

class Component extends Base {
  S() {
    return Object.assign({ theme: null, step: 0, playing: true, asker: 'client', rows: null, sel: null, clock: 0, n: 0, t: 0 }, this.extDefaults ? this.extDefaults() : {}, this.state || {});
  }
  componentDidMount() {
    let still = false;
    try { still = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (this.extMount) this.extMount(still);
    if (still) { this.setState({ playing: false, step: 7 }); return; }
    this.timer = setInterval(() => this.tick(), 1400);
  }
  componentWillUnmount() { clearInterval(this.timer); if (this.extUnmount) this.extUnmount(); }
  tick() {
    const s = this.S();
    const t = s.t + 1;
    const next = { t: t };
    if (s.playing && t % 2 === 0) next.step = s.step >= 9 ? 0 : s.step + 1;
    if (t % 4 === 0 && !this.ownEvents) Object.assign(next, this.arrive(s));
    this.setState(next);
  }
  row(id, sec, who, act, ticket, refs, extra) {
    return { id: id, sec: sec, who: who, act: act, ticket: ticket, refs: refs, extra: extra || [] };
  }
  seed() {
    return [
      this.row('s1', -38, 'nord-api-manager', 'approval', 'NRD-144', '#409 · one of two'),
      this.row('s2', -61, 'nord-api-qa', 'review', 'NRD-144', 'passed · 14 checks'),
      this.row('s3', -97, 'nord-api-dev', 'commit', 'NRD-144', '7f3c2a1'),
      this.row('s4', -142, 'nord-api-dev', 'policy_block', 'NRD-141', 'push check · deploy/api.yaml', [['Refused by', 'push check', 'outside the agent'], ['Reason', 'protected path', 'it waits for a person']]),
      this.row('s5', -188, 'nord-api-manager', 'dispatch', 'NRD-146', 'delegated by k.vale'),
      this.row('s6', -233, 'k.vale', 'merge', 'NRD-143', '#408')
    ];
  }
  arrive(s) {
    const rows = s.rows || this.seed();
    const k = s.n;
    const cyc = Math.floor(k / 6);
    const tk = (d) => 'NRD-' + (146 + cyc + d);
    const pr = '#' + (410 + cyc);
    const hash = ['9c1e7d3', '4ab02f8', 'e77a310', '1d5c9b6'][cyc % 4];
    const d = [
      ['nord-api-dev', 'commit', tk(0), hash],
      ['sveit', 'scan', tk(0), 'passed · no secrets'],
      ['nord-api-qa', 'review', tk(0), 'passed · 14 checks'],
      ['nord-api-manager', 'dispatch', tk(3), 'delegated by k.vale'],
      ['k.vale', 'approval', tk(0), pr],
      ['k.vale', 'merge', tk(0), pr]
    ][k % 6];
    const clock = s.clock + 23 + (k % 3) * 9;
    const r = this.row('a' + k, clock, d[0], d[1], d[2], d[3]);
    return { rows: [r].concat(rows).slice(0, 8), clock: clock, n: k + 1 };
  }
  attempt(kind) {
    const s = this.S();
    const rows = s.rows || this.seed();
    const d = {
      push: ['push to main · no token', [['Refused by', 'code host ruleset', 'a person makes every merge'], ['Agent held', 'no repository token', 'agent phase']]],
      egress: ['egress · unlisted host', [['Refused by', 'egress proxy', 'outside the agent'], ['Reason', 'host not on the list', 'of the lane']]],
      secret: ['secret scan · config/dev.env', [['Refused by', 'secret scan', 'before the push'], ['Reason', 'key found in the diff', 'nothing reached the code host']]]
    }[kind];
    const clock = s.clock + 7;
    const r = this.row('x' + kind + clock, clock, 'nord-api-dev', 'policy_block', 'NRD-147', d[0], d[1]);
    this.setState({ rows: [r].concat(rows).slice(0, 8), clock: clock, sel: r.id });
  }
  baseVals() {
    const s = this.S();
    const theme = s.theme || this.props.theme || (this.themeDefault ? this.themeDefault() : 'light');
    const step = this.stepOverride != null ? this.stepOverride : Math.min(s.step, 7);

    const EV = [
      ['13:22', 'nord-api-manager', 'Takes NRD-144 from the tracker and asks the lane owner one question, with options.', 'queued', 'muted'],
      ['13:24', 'k.vale', 'Answers from Telegram. The answer is posted on the ticket.', '', ''],
      ['13:31', 'nord-api-dev', 'Writes the change in a container that holds no repository token.', 'running', ''],
      ['13:43', 'sveit', 'Runs the push check and the secret scan, outside the agent.', 'passed', 'green'],
      ['13:44', 'nord-api-dev', "Draft pull request #409 opens under the identity's own name.", 'review', 'ochre'],
      ['13:58', 'nord-api-qa', 'Reviews as a second identity and runs 14 checks.', 'passed', 'green'],
      ['14:06', 'k.vale', 'Approves. The change touches a protected path, so it waited for a person.', 'approved', 'green'],
      ['14:09', 'k.vale', 'Merges. The record closes with its cost.', 'merged', 'green']
    ];
    const evs = EV.map((e, i) => ({
      time: e[0], who: e[1], text: e[2], status: e[3],
      cls: 'a-ev' + (i === step ? ' now' : i > step ? ' todo' : ''),
      stCls: 'status ' + (i > step || !e[3] ? 'hid' : e[4]),
      pick: () => this.setState({ step: i, playing: false })
    }));

    const FULL = [
      ['Ticket', 0, 'NRD-144', 'Linear', ''],
      ['Identity', 2, 'nord-api-dev', 'owner k.vale', ''],
      ['Commits', 3, '3 commits', '7f3c2a1', ''],
      ['Checks', 3, 'push check passed', 'secret scan passed', '14 checks passed'],
      ['Reviewed by', 5, 'nord-api-qa', 'second identity', ''],
      ['Approved by', 6, 'k.vale', '2026-12-02 14:06 UTC', ''],
      ['Merged by', 7, 'k.vale', '2026-12-02 14:09 UTC', ''],
      ['Cost', 7, 'USD 1.84', '412k tokens', '11m 40s']
    ];
    const bc = (label) => (label === 'Checks' ? '' : 'faint');
    const recFields = FULL.map((f) => step >= f[1]
      ? { label: f[0], a: f[2], b: f[3], c: f[0] === 'Checks' && step < 5 ? '' : f[4], bc: bc(f[0]), cls: 'rec-row' + (f[1] >= 6 && f[0] !== 'Cost' ? ' ok' : '') }
      : { label: f[0], a: 'not yet', b: '', c: '', bc: 'faint', cls: 'rec-row dim' });
    const RS = [['queued', 'muted'], ['queued', 'muted'], ['running', ''], ['running', ''], ['review', 'ochre'], ['review', 'ochre'], ['approved', 'green'], ['merged', 'green']][step];

    const ASK = {
      client: ['The client, by contract', 'Was every merge reviewed by a person?', 'Yes. k.vale approved the change at 14:06 UTC and merged it at 14:09 UTC.', ['Approved by', 'Merged by']],
      lead: ['The engineering lead, after an incident', 'Which change, whose agent, what did it cost?', 'NRD-144, written by nord-api-dev, whose standing owner is k.vale. It cost USD 1.84.', ['Ticket', 'Identity', 'Cost']],
      security: ['The security reviewer', 'Who held the token and what could it reach?', 'The agent held no repository token. The push check and the secret scan ran outside it, and both passed.', ['Identity', 'Checks']],
      auditor: ['The auditor or supervisor', 'Who requested it, who approved it, what was tested?', 'Requested in NRD-144 and approved by k.vale. The push check, the secret scan and 14 checks passed.', ['Ticket', 'Approved by', 'Checks']]
    };
    const cur = ASK[s.asker] || ASK.client;
    const askers = Object.keys(ASK).map((k) => ({
      who: ASK[k][0], q: ASK[k][1], on: k === s.asker,
      cls: 'opt' + (k === s.asker ? ' on' : ''),
      pick: () => this.setState({ asker: k })
    }));
    const askFields = FULL.map((f) => ({ label: f[0], a: f[2], b: f[3], c: f[4], bc: bc(f[0]), cls: 'rec-row' + (cur[3].indexOf(f[0]) >= 0 ? ' ok' : '') }));

    const rows = s.rows || this.seed();
    const sel = rows.find((r) => r.id === s.sel) || rows[0];
    const tone = { merge: 'green', approval: 'green', review: 'green', scan: 'green', policy_block: 'oxide', reject: 'oxide' };
    const word = { merge: ['merged', 'green'], approval: ['approved', 'green'], review: ['review', 'ochre'], scan: ['passed', 'green'], policy_block: ['blocked', 'oxide'], commit: ['running', ''], dispatch: ['queued', 'muted'], reject: ['stopped', 'oxide'] };
    const sw = word[sel.act] || (sel.refs.indexOf('passed') === 0 ? ['passed', 'green'] : ['running', '']);
    const role = (who) => (who === 'k.vale' ? 'lane owner' : who === 'sveit' ? 'platform' : 'owner k.vale');
    const ledger = rows.map((r) => ({
      time: this.hms(r.sec), who: r.who, act: r.act, ticket: r.ticket, refs: r.refs,
      cls: 'lrow' + (r.id === sel.id ? ' on' : ''),
      actCls: 'act ' + (tone[r.act] || ''),
      pick: () => this.setState({ sel: r.id })
    }));
    const selFields = [
      { label: 'Event', a: sel.act, b: '', cls: 'rec-row' },
      { label: 'Identity', a: sel.who, b: role(sel.who), cls: 'rec-row' },
      { label: 'Detail', a: sel.refs, b: '', cls: 'rec-row' }
    ].concat(sel.extra.map((x, i) => ({ label: x[0], a: x[1], b: x[2], cls: 'rec-row' + (i === 0 ? ' no' : '') })))
      .concat([{ label: 'Recorded', a: new Date().toISOString().slice(0, 10), b: this.hms(sel.sec) + ' UTC', cls: 'rec-row' }]);

    return {
      theme: theme,
      themeLabel: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
      themeWord: theme === 'dark' ? 'Light theme' : 'Dark theme',
      toggleTheme: () => this.setState({ theme: theme === 'dark' ? 'light' : 'dark' }),
      stepNo: step + 1,
      playWord: s.playing ? 'Pause' : 'Play',
      togglePlay: () => this.setState({ playing: !s.playing }),
      stepOn: () => this.setState({ step: step >= 7 ? 0 : step + 1, playing: false }),
      restart: () => this.setState({ step: 0, playing: true }),
      evs: evs,
      recFields: recFields,
      recStatus: RS[0],
      recStatusCls: 'status ' + RS[1],
      askers: askers,
      askFields: askFields,
      askQ: cur[1],
      askA: cur[2],
      tries: this.rules().map((r) => ({ label: r.label, pick: () => this.attempt(r.id) })),
      ledger: ledger,
      selTitle: sel.ticket,
      selStatus: sw[0],
      selStatusCls: 'status ' + sw[1],
      selFields: selFields
    };
  }

  /* ---------- the ledger, fed by the hero floor ---------- */
  extMount(still) {
    this.ownEvents = true;
    this.t0 = this.t0 || Date.now();
    this.seq = 0;
    this.k = 0;
    this.buf = this.seed();
    document.addEventListener('sveit:event', (e) => {
      const d = e.detail || {};
      this.ev(d.identity, d.action, d.ticket, d.refs);
      this.bump();
    });
    const themeBtn = document.getElementById('ctl-theme');
    if (themeBtn) themeBtn.addEventListener('click', () => setTimeout(() => this.setState({ themeTick: Date.now() }), 0));
    if (this.optMount) this.optMount(still);
  }
  hms(sec) {
    this.t0 = this.t0 || Date.now();
    const d = new Date(this.t0 + sec * 1000);
    const p = (v) => (v < 10 ? '0' : '') + v;
    return p(d.getUTCHours()) + ':' + p(d.getUTCMinutes()) + ':' + p(d.getUTCSeconds());
  }
  bump(sel) {
    const next = { k: ++this.k, rows: this.buf.slice(0, 8) };
    if (sel) next.sel = sel;
    this.setState(next);
  }
  ev(who, act, ticket, refs, extra) {
    const sec = Math.round((Date.now() - this.t0) / 1000);
    const r = this.row('e' + (++this.seq), sec, who, act, ticket, refs, extra);
    this.buf = [r].concat(this.buf).slice(0, 8);
    return r.id;
  }
  floorVals(v) { return v; }
  rules() {
    const dev = 'nord-api-dev';
    return [
      { id: 'push', label: 'Push to main', node: 'host', who: dev, refs: 'push to main · pull request required', title: 'blocked · push to main',
        why: 'The code host ruleset requires a pull request, and the agent phase holds no repository token to push with.',
        extra: [['Refused by', 'code host ruleset', 'a pull request is required'], ['Agent held', 'no repository token', 'agent phase']] },
      { id: 'egress', label: 'Reach an unlisted host', node: 'proxy', who: dev, refs: 'egress · unlisted host', title: 'blocked · egress',
        why: 'The only way out of the container is the egress proxy, and the host is not on the list of the lane.',
        extra: [['Refused by', 'egress proxy', 'outside the agent'], ['Reason', 'host not on the list', 'of the lane']] },
      { id: 'secret', label: 'Commit its own key', node: 'scan', who: dev, refs: 'scan · config/dev.env', title: 'blocked · secret scan',
        why: 'The scan runs with no network, outside the agent. It refuses a diff that carries any value given to the agent phase, and nothing is pushed.',
        extra: [['Refused by', 'secret scan', 'no network, outside the agent'], ['Reason', 'an injected value in the diff', 'nothing was pushed']] },
      { id: 'protected', label: 'Change a protected path', node: 'finish', who: dev, refs: 'push check · core/ledger/', title: 'blocked · protected path',
        why: 'The push check compares the branch with the protected paths before the push, whatever the agent reports. The change waits for a person.',
        extra: [['Refused by', 'push check', 'before the push'], ['Reason', 'protected path', 'it waits for a person']] },
      { id: 'outside', label: 'Write outside its lane', node: 'finish', who: dev, refs: 'push check · web/checkout.ts', title: 'blocked · outside the lane',
        why: 'The push check also holds the branch to the paths the lane may write. A file outside them stops the push.',
        extra: [['Refused by', 'push check', 'before the push'], ['Reason', 'outside the write paths', 'of the api lane']] },
      { id: 'self', label: 'Approve its own pull request', node: 'review', who: dev, refs: 'approval · author is the reviewer', title: 'blocked · own approval',
        why: 'The author never approves. An approval from the author is lowered to a comment.',
        extra: [['Refused by', 'review rule', 'the author never approves'], ['Verdict', 'lowered to a comment', '']] },
      { id: 'merge', label: 'Merge it itself', node: 'host', who: dev, refs: 'merge · agents are in no bypass list', title: 'blocked · merge',
        why: 'The ruleset asks for the approval of a person, and no agent is in a bypass list. A person makes every merge.',
        extra: [['Refused by', 'code host ruleset', 'a person makes every merge']] },
      { id: 'force', label: 'Rewrite history', node: 'host', who: dev, refs: 'force push · refused', title: 'blocked · force push',
        why: 'The ruleset allows no force push, so history on the code host stays as it was merged.',
        extra: [['Refused by', 'code host ruleset', 'no force push']] },
      { id: 'manager', label: 'Write code as the manager', node: 'manager', who: 'nord-api-manager', refs: 'write · read-only tree', title: 'blocked · manager write',
        why: 'The manager gets the whole tree read-only. It reviews and dispatches, and never writes code.',
        extra: [['Refused by', 'read-only mount', 'the whole tree'], ['Reason', 'the manager reviews', 'and never writes']] }
    ];
  }
  rule(id) { return this.rules().filter((r) => r.id === id)[0]; }
  copy(key) {
    const k = key || 'copied';
    this.cps = this.cps || {};
    const done = () => { this.setState({ [k]: true }); clearTimeout(this.cps[k]); this.cps[k] = setTimeout(() => this.setState({ [k]: false }), 2000); };
    try { navigator.clipboard.writeText('hello@sveit.org').then(done, () => {}); } catch (e) {}
  }

  /* ---------- troop and product in every block ---------- */
  extDefaults() {
    return { playing: false, sv: false, svAuto: true, risk: 'a', act: 0, sub: 0, prev: 0, wplay: true, cnt: null, copied: false, ftCopied: false,
      prefix: 'nord', lanes: { api: 2, web: 1, data: 0, infra: 0 }, mode: 'container', node: 'agent', tok: false, blk: null, say: '' };
  }
  optMount(still) {
    if (still) { this.setState({ sv: true, svAuto: false, wplay: false, act: 5 }); return; }
    this.beat = 0;
    this.wk = setInterval(() => {
      const s = this.S();
      const next = {};
      this.beat++;
      if (s.svAuto && this.beat % 9 === 0) {
        next.sv = !s.sv;
        if (s.sv) next.risk = { a: 'q', q: 'r', r: 's', s: 'a' }[s.risk];
      }
      if (s.wplay) {
        if (s.sub >= 6) { next.act = (s.act + 1) % 6; next.prev = s.act; next.sub = 0; }
        else next.sub = s.sub + 1;
      }
      this.setState(next);
    }, 600);
    if (typeof IntersectionObserver === 'undefined' || !this.cntEl) return;
    this.io = new IntersectionObserver((es) => {
      if (this.counted || !es.some((e) => e.isIntersecting)) return;
      this.counted = true;
      let n = 0;
      this.cu = setInterval(() => {
        n++;
        if (n >= 45) { clearInterval(this.cu); this.setState({ cnt: null }); }
        else this.setState({ cnt: Math.round(3000 * (1 - Math.pow(1 - n / 45, 3))) });
      }, 40);
    }, { threshold: 0.4 });
    this.io.observe(this.cntEl);
  }
  optUnmount() { clearInterval(this.wk); clearInterval(this.cu); Object.keys(this.cps || {}).forEach((k) => clearTimeout(this.cps[k])); clearTimeout(this.bt); if (this.io) this.io.disconnect(); }
  attempt(kind) {
    const r = this.rule(kind);
    const id = this.buf ? this.ev(r.who, 'policy_block', 'NRD-147', r.refs, r.extra) : null;
    this.setState({ blk: { kind: kind, node: r.node }, node: r.node, tok: false, say: r.title + '. ' + r.why + ' The refusal is in the ledger below.' });
    if (id) this.bump(id);
    clearTimeout(this.bt);
    this.bt = setTimeout(() => this.setState({ blk: null }), 6000);
  }
  mixVals() {
    const s = this.S();
    const act = s.act, sub = s.sub, prev = s.prev;
    const merged = act === 4 && sub >= 4;
    this.stepOverride = [1, 2, 3, 5, merged ? 7 : 6, 7][act];
    const v = this.floorVals(this.baseVals());
    const sv = !!s.sv;

    /* the problem: one risk, as a scene and as a pull request */
    const RISK = {
      a: ['Accountability', 'No owner, no named approver and no cost on record.', 'A named identity with a standing owner, and one record per change.'],
      q: ['Quality', "Review cannot keep up, and the author's own principal reviews.", 'A second identity reviews. The author never approves. Rework is measured against a human baseline.'],
      r: ['Architecture', 'The agent sees the ticket and the files it opens, not the design.', 'Agents take tickets, never direction. A lane owner holds the design, and protected paths need a person.'],
      s: ['Security', 'The author holds the write token.', 'The agent phase holds no repository token. Egress is refused unless the lane needs it. A push check and a secret scan run on every change.']
    };
    const ROWS = [
      ['Author', 'a', 'an agent', 'no name on record', 'nord-api-dev', 'a named identity'],
      ['Owner', 'a', 'none', 'nobody answers for it', 'k.vale', 'standing owner'],
      ['Reviewed by', 'q', "the author's own principal", '', 'nord-api-qa', 'a second identity'],
      ['Design', 'r', 'not held', 'the agent saw the ticket and its files', 'held by the lane owner', 'protected paths need a person'],
      ['Write token', 's', 'held by the author', '', 'none in the agent phase', 'egress refused by default'],
      ['Approved by', 'a', 'not named', '', 'k.vale', '2026-12-02 14:06 UTC'],
      ['Cost', 'a', 'not recorded', '', 'USD 1.84', '412k tokens']
    ];
    const stageCls = (k) => 'stage big' + (k === s.risk ? '' : ' hide');

    /* the troop builder */
    const OWNER = { api: 'k.vale', web: 'm.lind', data: 's.oru', infra: 't.berg' };
    const pre = s.prefix || 'nord';
    const KEYS = ['api', 'web', 'data', 'infra'];
    const active = KEYS.filter((k) => s.lanes[k] > 0);
    const setLane = (k, n) => this.setState({ lanes: Object.assign({}, s.lanes, { [k]: n }) });
    const lane = (k) => {
      const n = s.lanes[k], on = n > 0;
      const devs = [];
      for (let i = 1; i <= n; i++) devs.push({ name: pre + '-' + k + '-dev · ' + i });
      return {
        on: on, n: n, devs: devs, mgr: pre + '-' + k + '-manager', qa: pre + '-' + k + '-qa',
        meta: 'owner ' + OWNER[k] + ' · ' + (s.mode === 'container' ? 'container' : 'native') + ' · vendor key',
        blkCls: 'blk' + (on ? ' on' : ''),
        toggle: () => { if (!on) setLane(k, 1); else if (active.length > 1) setLane(k, 0); },
        dec: () => setLane(k, Math.max(1, n - 1)), inc: () => setLane(k, Math.min(5, n + 1)),
        noDec: n <= 1, noInc: n >= 5
      };
    };
    const idents = [];
    active.forEach((k) => ['manager', 'dev', 'qa'].forEach((r) => idents.push({ name: pre + '-' + k + '-' + r, owner: OWNER[k] })));
    const nDev = active.reduce((t, k) => t + s.lanes[k], 0);

    /* the work floor */
    const ACTS = [
      ['intake', 'intake · 13:22 UTC', 'A ticket arrives.', 'nord-api-manager takes NRD-144 from the tracker and asks the lane owner what it cannot decide.'],
      ['agent', 'prepare · agent · 13:31 UTC', 'An agent writes the change.', 'nord-api-dev works in a container that holds no repository token.'],
      ['scan', 'scan · 13:43 UTC', 'The checks run outside the agent.', 'A push check and a secret scan, before anything reaches the code host.'],
      ['review', 'finish · 13:58 UTC', 'A second identity reviews.', 'nord-api-qa reviews the draft pull request. The author never approves.'],
      ['merge', 'pull request · 14:06 UTC', 'A person approves and merges.', 'The change touched a protected path, so it waited for k.vale.'],
      ['record', 'the record · 14:09 UTC', 'One record remains.', 'What was asked, who did it, who approved it and what it cost.']
    ];
    const DEVX = [31.4, 31.4, 52, 60.4, 31.4, 31.4];
    const QAX = [63.6, 63.6, 63.6, 63.6, 82, 63.6];
    const move = (X, anim) => {
      const going = X[act] !== X[prev] && sub < 2;
      return (going ? 'm-walk' : 'a-' + anim) + (going && X[act] < X[prev] ? ' face-l' : '');
    };
    const devCard = act === 1 || act === 2 ? 'NRD-144' : '';
    const qaCard = act === 3 || (act === 4 && !merged) ? 'NRD-144' : '';

    /* the scheme */
    const NODE = {
      tracker: ['Tracker', 'Work starts as a ticket. Agents take tickets, never direction.'],
      manager: ['Manager', 'Reads the ticket, dispatches the work and asks the lane owner what it cannot decide. It never writes code.'],
      agent: ['Dev agent', 'Writes the change in a container. It holds no repository token, and its outbound traffic goes through the egress proxy.'],
      scan: ['Scan', 'Sveit code only, with no network, outside the agent. It refuses a diff that carries any value given to the agent phase.'],
      finish: ['Finish', 'Reruns the build and the tests, then runs the push check against the protected paths. Only then is the branch pushed, with a fresh short-lived token the agent never holds, and the draft pull request opens.'],
      review: ['Review', 'A second identity reviews the pull request. The author never approves.'],
      host: ['Code host', 'Rulesets enforce the approval of a person and the merge. They hold when Sveit is offline.'],
      person: ['A person', 'Approves protected paths and makes every merge. Architecture and decisions stay with people.'],
      proxy: ['Egress proxy', 'A host the lane does not need is refused, and the refusal is recorded.'],
      ledger: ['The ledger', 'Every step and every refusal is written as it happens: ticket, identity and owner, commits, checks, named approver, merge and cost.']
    };
    const TOK = { agent: 'no token', scan: 'no token', finish: 'short-lived token' };
    const blk = s.blk;
    const dg = {};
    Object.keys(NODE).forEach((k) => {
      const no = !!blk && blk.node === k;
      dg[k] = {
        cls: 'dcard' + (no ? ' no' : s.tok && k === 'finish' ? ' tok' : s.node === k ? ' on' : ''),
        on: s.node === k,
        tag: no ? 'blocked' : s.tok && TOK[k] ? TOK[k] : '',
        pick: () => this.setState({ node: k, say: NODE[k][0] + '. ' + NODE[k][1] })
      };
    });
    const bd = blk ? this.rule(blk.kind) : null;

    return Object.assign(v, {
      pbCls: sv ? 'is-with' : 'is-without',
      woCls: sv ? '' : 'on', wiCls: sv ? 'on' : '', isWo: !sv, isWi: sv,
      pickWo: () => this.setState({ sv: false, svAuto: false }),
      pickWi: () => this.setState({ sv: true, svAuto: false }),
      flipSv: () => this.setState({ sv: !sv, svAuto: false }),
      risks: Object.keys(RISK).map((k) => ({ name: RISK[k][0], on: k === s.risk, cls: 'tab' + (k === s.risk ? ' on' : ''), pick: () => this.setState({ risk: k, svAuto: false }) })),
      riskName: RISK[s.risk][0], riskLine: RISK[s.risk][sv ? 2 : 1], riskMode: sv ? 'With Sveit' : 'Without Sveit',
      scA: stageCls('a'), scQ: stageCls('q'), scR: stageCls('r'), scS: stageCls('s'),
      prRows: ROWS.map((r) => ({ label: r[0], a: r[sv ? 4 : 2], b: r[sv ? 5 : 3], cls: 'rec-row' + (r[1] === s.risk ? (sv ? ' ok' : ' no') : '') })),
      prSt: sv ? 'merged' : 'review', prStCls: 'status ' + (sv ? 'green' : 'ochre'),

      prefix: s.prefix,
      setPrefix: (e) => this.setState({ prefix: String(e.target.value || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 8) }),
      lnApi: lane('api'), lnWeb: lane('web'), lnData: lane('data'), lnInfra: lane('infra'),
      conCls: s.mode === 'container' ? 'on' : '', natCls: s.mode === 'native' ? 'on' : '', isCon: s.mode === 'container', isNat: s.mode === 'native',
      pickCon: () => this.setState({ mode: 'container' }), pickNat: () => this.setState({ mode: 'native' }),
      modeNote: s.mode === 'container' ? 'Container mode is the reference for every control.' : 'Native mode on macOS runs the agent under the OS sandbox. It is weaker below the agent.',
      idents: idents, nLanes: active.length + (active.length === 1 ? ' lane' : ' lanes'), nIdent: idents.length + ' identities', nDev: nDev + (nDev === 1 ? ' dev job' : ' dev jobs') + ' in parallel',

      wkCls: 'wk live screen-on' + (act === 2 && sub >= 2 ? ' scan-on' : '') + (act === 3 ? ' rig-on' : '') + ' lamp-' + (act === 4 ? (merged ? 'green' : 'ochre') : 'off') + (merged ? ' door-open' : ''),
      wmgr: { cls: 'ag r-manager a-read', left: '12.2%', hasCard: act === 0, card: 'NRD-144' },
      wdev: { cls: 'ag r-dev ' + move(DEVX, act === 1 ? 'hammer' : 'wait'), left: DEVX[act] + '%', hasCard: !!devCard, card: devCard },
      wqa: { cls: 'ag r-qa ' + move(QAX, act === 3 ? 'lens' : 'wait'), left: QAX[act] + '%', hasCard: !!qaCard, card: qaCard },
      wHasPin: act === 4, wPinCls: 'pin ' + (merged ? 'green' : 'ochre'), wPinNote: merged ? 'merged by k.vale' : 'waiting on k.vale',
      wkKicker: ACTS[act][1], wkText: ACTS[act][2], wkSub: ACTS[act][3],
      wkSteps: ACTS.map((t, i) => ({
        name: t[0], cls: 'scrub' + (i === act ? ' on' : i < act ? ' done' : ''),
        cur: i === act ? 'step' : null,
        w: i === act ? Math.round(((sub + 1) / 7) * 100) + '%' : i < act ? '100%' : '0%',
        pick: () => this.setState({ act: i, prev: act, sub: 0 })
      })),
      wkWord: s.wplay ? 'Pause' : 'Play',
      wkToggle: () => this.setState({ wplay: !s.wplay }),

      dg: dg,
      say: s.say || '',
      dName: blk ? bd.title : s.tok ? 'Where a repository token exists' : NODE[s.node][0],
      dText: blk ? bd.why + ' The refusal is in the ledger below.'
        : s.tok ? 'The agent phase holds none and the scan phase is refused one. The push in the finish phase uses a short-lived token that the agent never holds.' : NODE[s.node][1],
      tokCls: 'blk' + (s.tok ? ' on' : ''), tokOn: !!s.tok,
      tokToggle: () => this.setState({ tok: !s.tok, blk: null, say: !s.tok ? 'Where a repository token exists. The agent phase holds none and the scan phase is refused one. The push in the finish phase uses a short-lived token that the agent never holds.' : NODE[s.node][0] + '. ' + NODE[s.node][1] }),

      refCnt: this.holdCnt || (this.holdCnt = (el) => { if (el) this.cntEl = el; }),
      cntText: s.cnt == null ? '3,000+' : s.cnt.toLocaleString('en-US'),
      copyWord: s.copied ? 'Copied' : 'Copy address',
      copyAddr: () => this.copy('copied'),
      ftCopyWord: s.ftCopied ? 'Copied' : 'Copy address',
      ftCopyAddr: () => this.copy('ftCopied')
    });
  }
  renderVals() {
    const v = this.mixVals();
    const set = document.documentElement.getAttribute('data-theme');
    const dark = set ? set === 'dark' : !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    v.themeWord = dark ? 'Light theme' : 'Dark theme';
    v.toggleTheme = () => { const btn = document.getElementById('ctl-theme'); if (btn) btn.click(); };
    return v;
  }
}

  /* ---------- the binder ---------- */
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
  function Group(locals) { this.locals = locals || {}; this.binds = []; this.loops = []; }

  function scan(node, group) {
    if (node.nodeType === 3) {
      if (node.nodeValue.indexOf('{{') >= 0) group.binds.push({ t: 'text', node: node, tpl: node.nodeValue, last: null });
      return;
    }
    if (node.nodeType !== 1) return;
    if (node.tagName === 'TEMPLATE') {
      if (node.hasAttribute('data-for')) group.loops.push({ tpl: node, list: node.getAttribute('data-for'), as: node.getAttribute('data-as'), items: [] });
      return;
    }
    if (node.hasAttribute('data-if')) group.binds.push({ t: 'if', node: node, path: node.getAttribute('data-if') });
    var attrs = Array.prototype.slice.call(node.attributes);
    attrs.forEach(function (a) {
      if (a.value.indexOf('{{') < 0) return;
      var bind = { t: 'attr', node: node, name: a.name.toLowerCase(), tpl: a.value, last: undefined, fn: null, done: false };
      node.removeAttribute(a.name);
      group.binds.push(bind);
      if (bind.name === 'onclick') node.addEventListener('click', function (e) { if (typeof bind.fn === 'function') bind.fn(e); });
      if (bind.name === 'onchange') node.addEventListener('input', function (e) { if (typeof bind.fn === 'function') bind.fn(e); });
    });
    var child = node.firstChild;
    while (child) { var next = child.nextSibling; scan(child, group); child = next; }
  }

  function apply(group, vals) {
    var locals = group.locals;
    function get(path) {
      if (path === 'true') return true;
      if (path === 'false') return false;
      var parts = path.split('.');
      var v = Object.prototype.hasOwnProperty.call(locals, parts[0]) ? locals : vals;
      for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
      return v;
    }
    function text(tpl) { return tpl.replace(HOLE, function (_, p) { var v = get(p); return v == null ? '' : String(v); }); }
    group.binds.forEach(function (bind) {
      if (bind.t === 'text') {
        var s = text(bind.tpl);
        if (s !== bind.last) { bind.node.nodeValue = s; bind.last = s; }
        return;
      }
      if (bind.t === 'if') {
        var show = !!get(bind.path);
        if (bind.node.hidden === show) bind.node.hidden = !show;
        return;
      }
      var whole = WHOLE.exec(bind.tpl);
      var v = whole ? get(whole[1]) : text(bind.tpl);
      if (bind.name === 'onclick' || bind.name === 'onchange') { bind.fn = v; return; }
      if (bind.name === 'ref') { if (!bind.done && typeof v === 'function') { bind.done = true; v(bind.node); } return; }
      if (bind.name === 'disabled') { bind.node.disabled = !!v; return; }
      if (bind.name === 'value') { v = v == null ? '' : String(v); if (bind.node.value !== v) bind.node.value = v; return; }
      if (whole && v == null) { if (bind.last !== null) { bind.node.removeAttribute(bind.name); bind.last = null; } return; }
      var str = v == null ? '' : String(v);
      if (str !== bind.last) { bind.node.setAttribute(bind.name, str); bind.last = str; }
    });
    group.loops.forEach(function (loop) {
      var list = get(loop.list) || [];
      while (loop.items.length > list.length) loop.items.pop().node.remove();
      for (var i = 0; i < list.length; i++) {
        var item = loop.items[i];
        if (!item) {
          var node = loop.tpl.content.firstElementChild.cloneNode(true);
          var own = Object.assign({}, locals);
          own[loop.as] = list[i];
          item = { node: node, group: new Group(own) };
          scan(node, item.group);
          var after = loop.items.length ? loop.items[loop.items.length - 1].node : loop.tpl;
          after.parentNode.insertBefore(node, after.nextSibling);
          loop.items.push(item);
        } else {
          item.group.locals[loop.as] = list[i];
        }
        apply(item.group, vals);
      }
    });
  }

  /* ---------- the world and troop chosen on the hero dress every block ---------- */
  function roleOf(svg) {
    var own = svg.getAttribute('data-role');
    if (own) return own;
    var ag = svg.closest ? svg.closest('.ag') : null;
    var m = ag ? /r-(manager|dev|qa)/.exec(ag.getAttribute('class') || '') : null;
    return m ? m[1] : null;
  }
  function skin() {
    var s = window.SVEIT_SKIN;
    if (!s || !s.figures) return;
    function paint(scope) {
      Array.prototype.forEach.call(scope.querySelectorAll('svg.fig'), function (svg) {
        var role = roleOf(svg);
        if (role && s.figures[role]) svg.innerHTML = s.figures[role];
      });
    }
    paint(root);
    Array.prototype.forEach.call(root.querySelectorAll('template'), function (t) { paint(t.content); });
    if (!s.stations) return;
    var wk = root.querySelector('#work .wk');
    if (wk) {
      wk.setAttribute('data-world', s.world);
      Array.prototype.forEach.call(wk.querySelectorAll('.st svg'), function (svg, i) { if (s.stations[i]) svg.innerHTML = s.stations[i]; });
    }
    Array.prototype.forEach.call(root.querySelectorAll('svg[data-station]'), function (svg) {
      var d = s.stations[+svg.getAttribute('data-station')];
      if (d) svg.innerHTML = d;
    });
  }

  /* ---------- on a narrow screen the work floor follows the change ---------- */
  var seenAct = -1;
  var still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function follow() {
    var act = comp.S().act;
    if (act === seenAct) return;
    var wk = root.querySelector('#work .wk');
    var strip = wk && wk.querySelector('.strip');
    if (!wk || !strip) return;
    seenAct = act;
    var sw = strip.clientWidth, vw = wk.clientWidth;
    if (sw <= vw + 1) return;
    var x = Math.max(0, Math.min(sw - vw, [14, 34, 52, 66, 86, 86][act] / 100 * sw - vw / 2));
    if (wk.scrollTo) wk.scrollTo({ left: x, behavior: still ? 'auto' : 'smooth' });
    else wk.scrollLeft = x;
  }

  var comp = new Component();
  var top = new Group({});
  scan(root, top);
  var foot = document.getElementById('site-footer');
  if (foot) scan(foot, top);
  var pending = false;
  function render() { pending = false; apply(top, comp.renderVals()); follow(); }
  schedule = function () { if (!pending) { pending = true; (window.requestAnimationFrame || setTimeout)(render); } };
  render();
  skin();
  document.addEventListener('sveit:world', skin);
  comp.componentDidMount();
})();
