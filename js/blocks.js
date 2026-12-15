/* Sveit site: the blocks under the hero. No build step.
   The markup in index.html holds the default state as plain text and attributes, readable with scripts off. Its
   data-b, data-if and <template data-for> name what the small binder at the foot of this file keeps up to date from
   Component.renderVals(); the binder keeps the elements in place, so transitions hold.
   The specimen, one change from ticket to merge, is defined once in js/specimen.js.
   Project nord, lane api, the owners and every figure in the specimens are invented. */
(function () {
  'use strict';
  var root = document.getElementById('blocks');
  var SP = window.SVEIT_SPECIMEN;
  if (!root || !SP) return;

  var schedule = function () {};

  /* each reader of the record has its own fragment: #record-client, #record-lead, #record-security, #record-auditor.
     Without scripts the static answers carry these ids. With scripts the page reads the fragment, selects that
     reader and scrolls so that its question and the first line of its answer are on screen; picking a reader
     rewrites the fragment in place, without a jump. */
  var READERS = ['client', 'lead', 'security', 'auditor'];
  function hashReader() {
    var m = /^#record-([a-z]+)$/.exec(location.hash || '');
    return m && READERS.indexOf(m[1]) >= 0 ? m[1] : null;
  }
  function readerHash(k) {
    try { history.replaceState(history.state, '', location.pathname + location.search + '#record-' + k); } catch (e) {}
  }
  var startReader = hashReader();
  /* where the specimen notice, the chosen question and the first line of its answer sit, in page coordinates */
  function answerSpot() {
    var rec = document.getElementById('record'), q = rec && rec.querySelector('.rec-ans .h2'), a = rec && rec.querySelector('.rec-ans .body');
    if (!q || !a || !q.getClientRects().length) return null;
    /* the specimen notice travels with the answer: the group starts at the notice, so a forwarded answer lands with it */
    var n = rec.querySelector('.rec-ans .rec-note');
    if (n && n.getClientRects().length) q = n;
    var r = document.createRange(); r.selectNodeContents(a);
    var line = r.getClientRects()[0] || a.getBoundingClientRect();
    return { rec: rec, top: q.getBoundingClientRect().top + window.scrollY, bottom: line.bottom + window.scrollY };
  }
  /* a reader picked by tap keeps the question and the first line of the answer on screen: where they would fall
     outside it, the page moves just far enough, at once (no smooth scroll, so reduced motion holds); else it stays */
  function fitAnswer() {
    var at = answerSpot();
    if (!at) return;
    var top = at.top - window.scrollY, bottom = at.bottom - window.scrollY;
    if (top < 8) window.scrollBy(0, top - 16);
    else if (bottom > window.innerHeight - 8) window.scrollBy(0, Math.min(bottom - window.innerHeight + 24, top - 16));
  }
  function Base() { this.props = {}; this.state = {}; }
  Base.prototype.setState = function (patch) {
    this.state = Object.assign({}, this.state, patch);
    schedule();
  };

class Component extends Base {
  S() {
    return Object.assign({ theme: null, step: 0, playing: true, asker: 'client', rows: null, selRow: null, clock: 0, n: 0, t: 0 }, this.extDefaults ? this.extDefaults() : {}, this.state || {});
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
    this.setState(next);
  }
  row(id, sec, who, act, ticket, refs, extra) {
    return { id: id, sec: sec, who: who, act: act, ticket: ticket, refs: refs, extra: extra || [] };
  }
  seed() {
    if (!this.seedRows) {
      /* the controls open on one rule: its refusal is seeded at the top of the ledger and selected; the floor's first
         event of the replay arrives above it at once, so it reads second soon after load, and stays selected */
      const push = this.rule('push');
      this.seedRows = [this.row('p0', -2, push.who, 'policy_block', 'NRD-147', push.refs, push.extra)]
        .concat(SP.seed.slice().reverse().map((r, i) => this.row('s' + i, -r[0], r[1], r[2], r[3], r[4], r[6])));
    }
    return this.seedRows;
  }
  baseVals() {
    const s = this.S();
    const theme = s.theme || this.props.theme || (this.themeDefault ? this.themeDefault() : 'light');
    const R = SP.replay;
    const M = SP.ids.manager, D = SP.ids.dev, O = SP.owner;

    /* the record of the specimen; on the work floor each field, and each part of the checks, fills at its point */
    const bc = (f) => (f.key === 'checks' ? '' : 'faint');
    const OK = ['agentApproval', 'personApproval', 'merge'];
    const p = this.wkP == null ? 99 : this.wkP;
    const FILL = { ticket: [0], identity: [10], commits: [13], checks: [22, 33, 40], agentApproval: [44], personApproval: [50], merge: [53], cost: [53] };
    const recFields = SP.record.filter((f) => !f.pilot).map((f) => {
      const at = FILL[f.key];
      if (p < at[0]) return { label: f.label, a: 'not yet', b: '', c: '', bc: 'faint', cls: 'rec-row dim' };
      const part = (i, x) => (at[i] == null || p >= at[i] ? x : '');
      return { label: f.label, a: f.a, b: part(1, f.b), c: part(2, f.c), bc: bc(f), cls: 'rec-row' + (OK.indexOf(f.key) >= 0 ? ' ok' : '') };
    });
    const RS = p < 10 ? ['queued', 'muted'] : p < 34 ? ['running', ''] : p < 40 ? ['pr open', ''] : p < 44 ? ['review', ''] : p < 53 ? ['waits on ' + O, 'ochre'] : ['merged', 'green'];

    /* the four askers: each answer claims only what today's record holds, and says where each fact comes from:
       today's record, the rules Sveit sets on the code host, Sveit's token policy, the egress log, the tracker, or the
       pilot release */
    const ASK = {
      client: ['The client, by contract', 'Did a person approve and merge this change?',
        'Yes, says today\'s record: ' + M + ', an agent, approved as one of two at 13:58 UTC. ' + O + ', a person, approved at 14:06 UTC and merged at 14:09 UTC. The rules Sveit sets on the code host require a person\'s approval and let only people merge.',
        ['agentApproval', 'personApproval', 'merge']],
      lead: ['The engineering lead, after an incident', 'Which change, whose agent, what did it cost?',
        'From today\'s record: ' + SP.ticket + ', written by ' + D + ', whose standing owner is ' + O + '. It cost ' + SP.cost + '.',
        ['ticket', 'identity', 'cost']],
      security: ['The security reviewer', 'Who held the token and what could it reach?',
        'Today\'s record names the identity, ' + D + ', and the checks: the scan and the push check ran outside the agent and passed. Tokens and connections are not in it. Token scope is Sveit\'s policy for every job: prepare gets a token for this one repository that lives at most an hour, the agent phase holds none, the scan none, and finish a fresh one, for this repository and at most an hour. In container mode, as for this change, the agent phase reaches only the model vendor and the role\'s list, on port 443. The egress log holds each connection with its host and size.',
        ['identity', 'checks']],
      auditor: ['The auditor or supervisor', 'Who requested it, who approved it, what was tested?',
        'Requested: ticket ' + SP.ticket + ', in the tracker and today\'s record. A requester field arrives in the pilot release. Approved, in the record: ' + M + ', an agent, one of two, and ' + O + ', a person. Tested: the secret scan, the push check and 14 required checks.',
        ['ticket', 'agentApproval', 'personApproval', 'checks']]
    };
    const cur = ASK[s.asker] || ASK.client;
    const readerUrl = location.href.split('#')[0] + '#record-' + (ASK[s.asker] ? s.asker : 'client');
    const askers = Object.keys(ASK).map((k) => ({
      who: ASK[k][0], q: ASK[k][1], on: k === s.asker,
      cls: 'opt' + (k === s.asker ? ' on' : ''),
      pick: () => { this.pickReader(k); readerHash(k); this.reveal = true; }
    }));
    const askFields = SP.record.map((f) => ({ label: f.label, a: f.a, b: f.b, c: f.c, bc: bc(f), cls: 'rec-row' + (f.pilot ? ' dim' : cur[3].indexOf(f.key) >= 0 ? ' ok' : '') }));

    /* the ledger: a chosen row is kept as the row itself, so it stays chosen while rows arrive.
       until a row is picked, the refused push to main stays selected */
    const sel = s.selRow || this.seed()[0];
    /* the chosen event is pinned: while its detail is open it stays in the table, as the last of the eight rows once
       newer events would push it out, so the list keeps its newest-first order */
    let rows = s.rows || this.seed();
    if (!rows.some((r) => r.id === sel.id)) rows = rows.slice(0, 7).concat([sel]);
    const tone = { merge: 'green', approval: 'green', review_posted: 'green', pr_opened: 'green', pr_ready: 'green', policy_block: 'oxide' };
    const word = { merge: ['merged', 'green'], approval: ['approved', 'green'], review_posted: ['posted', 'green'], pr_opened: ['pr open', ''], pr_ready: ['ready', 'green'], policy_block: ['blocked', 'oxide'], commit: ['running', ''], dispatch: ['queued', 'muted'] };
    const sw = word[sel.act] || (sel.refs.indexOf('passed') === 0 ? ['passed', 'green'] : ['running', '']);
    const role = (who) => (who === O ? 'lane owner' : who === 'sveit' ? 'platform' : 'owner ' + O);
    const own = sel.ticket === SP.ticket ? SP.when(sel.who, sel.act) : null;
    const selFields = [
      { label: 'Event', a: sel.act, b: '', cls: 'rec-row' },
      { label: 'Identity', a: sel.who, b: role(sel.who), cls: 'rec-row' },
      { label: 'Detail', a: sel.refs, b: '', cls: 'rec-row' }
    ].concat(sel.extra.map((x, i) => ({ label: x[0], a: x[1], b: x[2], cls: 'rec-row' + (i === 0 ? ' no' : '') })))
      .concat([{ label: 'Replay', a: R.fmt(sel.sec), b: 'replay time, not a record date', cls: 'rec-row' }])
      .concat(own ? [{ label: 'Recorded', a: own, b: 'the specimen\'s own time', cls: 'rec-row' }] : []);

    const ledger = rows.map((r) => ({
      time: R.fmt(r.sec), who: r.who, act: r.act, ticket: r.ticket, refs: r.refs,
      cls: 'lrow' + (r.id === sel.id ? ' on' : ''),
      on: r.id === sel.id,
      id: r.id,
      name: R.fmt(r.sec) + ' ' + r.act + ', ' + r.ticket + ': show the detail',
      /* on a phone, a row picked in the ledger shows its detail inside the row, under the event */
      inl: !!s.eLow && r.id === sel.id,
      x: s.eLow && r.id === sel.id ? selFields : [],
      actCls: 'act ' + (tone[r.act] || ''),
      pick: (e) => { this.hold(e); this.setState({ selRow: r, eLow: true }); }
    }));
    const selIn = rows.some((r) => r.id === sel.id);
    return {
      theme: theme,
      themeLabel: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
      themeWord: theme === 'dark' ? 'Light theme' : 'Dark theme',
      toggleTheme: () => this.setState({ theme: theme === 'dark' ? 'light' : 'dark' }),
      recFields: recFields,
      recStatus: RS[0],
      recStatusCls: 'status ' + RS[1],
      askers: askers,
      askFields: askFields,
      askQ: cur[1],
      askA: cur[2],
      askSec: s.asker === 'security',
      /* "Copied" only while the copied address is the one of the reader on screen */
      linkWord: s.linkCopied && s.linkCopied === readerUrl ? 'Copied' : 'Copy link',
      linkSay: s.linkCopied && s.linkCopied === readerUrl ? 'Link copied' : '',
      copyLink: () => this.copy('linkCopied', readerUrl),
      tryPush: () => this.attempt('push'),
      tries: this.rules().slice(1).map((r) => ({ label: r.label, pick: () => this.attempt(r.id) })),
      ledger: ledger,
      selTitle: sel.ticket,
      selStatus: sw[0],
      selStatusCls: 'status ' + sw[1],
      selFields: selFields,
      selId: sel.id,
      selIn: selIn
    };
  }

  /* ---------- the ledger, fed by the hero floor, on the specimen's replay clock ---------- */
  extMount(still) {
    this.ownEvents = true;
    this.seq = 0;
    this.k = 0;
    this.buf = this.seed();
    document.addEventListener('sveit:event', (e) => {
      const d = e.detail || {};
      this.ev(d.identity, d.action, d.ticket, d.refs);
      this.bump();
    });
    /* the ledger is live: events go in as they arrive, each with a short movement (see render). It holds still only
       under a hand: while a mouse or pen is over it or its open detail, while keyboard focus is inside either, and
       for 5 s after the last touch that started there, so the row a reader aims at is the row they pick. Events
       that arrive meanwhile are kept and go in once none of these holds. Being on screen is no reason to hold.
       A tried rule's refusal still goes in at once (bump with a row) */
    this.held = false;
    const lw = root.querySelector('#controls .lwrap');
    const panel = document.getElementById('ledger-sel');
    if (lw) {
      const zones = [lw].concat(panel ? [panel] : []);
      const over = new Set();
      let inside = false, touched = false, tt = 0;
      const hold = () => {
        const h = over.size > 0 || inside || touched;
        if (h === this.held) return;
        this.held = h;
        /* a hold begins: a row still moving into place goes to its place at once, so nothing moves under a hand */
        if (h) Array.prototype.forEach.call(lw.querySelectorAll('tr'), (tr) => { if (tr.getAnimations) tr.getAnimations().forEach((a) => a.finish()); });
        if (!h && this.late) this.bump();
      };
      /* focus holds when it is the keyboard's: a tap or a click leaves a focused row behind, and that is no hand */
      const kbd = (el) => { try { return el.matches(':focus-visible'); } catch (x) { return true; } };
      const within = (el) => !!el && zones.some((x) => x.contains(el));
      zones.forEach((z) => {
        z.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') { over.add(z); hold(); } });
        z.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') { over.delete(z); hold(); } });
        z.addEventListener('pointerdown', (e) => {
          if (e.pointerType !== 'touch') return;
          touched = true; clearTimeout(tt); hold();
        });
        z.addEventListener('pointerup', (e) => {
          if (e.pointerType !== 'touch') return;
          clearTimeout(tt); tt = setTimeout(() => { touched = false; hold(); }, 5000);
        });
        z.addEventListener('pointercancel', (e) => {
          if (e.pointerType !== 'touch') return;
          clearTimeout(tt); tt = setTimeout(() => { touched = false; hold(); }, 5000);
        });
        z.addEventListener('focusin', (e) => { inside = kbd(e.target); hold(); });
        z.addEventListener('focusout', (e) => { inside = within(e.relatedTarget) && kbd(e.relatedTarget); hold(); });
      });
      /* a key pressed while a row has focus makes that focus the keyboard's */
      lw.addEventListener('keydown', () => { if (!inside && within(document.activeElement)) { inside = true; hold(); } });
    }
    const themeBtn = document.getElementById('ctl-theme');
    if (themeBtn) themeBtn.addEventListener('click', () => setTimeout(() => this.setState({ themeTick: Date.now() }), 0));
    if (this.optMount) this.optMount(still);
  }
  /* a tried rule passes its refusal: it goes in at once and is selected, even while the ledger is held */
  bump(sel) {
    if (this.held && !sel) { this.late = true; return; }
    this.late = false;
    const next = { k: ++this.k, rows: this.buf.slice(0, 8) };
    if (sel) next.selRow = sel;
    this.setState(next);
  }
  ev(who, act, ticket, refs, extra) {
    const r = this.row('e' + (++this.seq), SP.replay.now(), who, act, ticket, refs, extra);
    this.buf = [r].concat(this.buf).slice(0, 8);
    return r;
  }
  floorVals(v) { return v; }
  rules() {
    const dev = SP.ids.dev;
    return [
      { id: 'push', label: 'Push to main', node: 'host', who: dev, refs: 'push to main · pull request required', title: 'blocked · push to main',
        why: 'The code host ruleset requires a pull request, and the agent phase holds no repository token to push with.',
        extra: [['Refused by', 'code host ruleset', 'a pull request is required'], ['Agent held', 'no repository token', 'agent phase']] },
      { id: 'egress', label: 'Reach an unlisted host', node: 'proxy', who: dev, refs: 'egress · unlisted host', title: 'blocked · egress',
        why: 'In the agent phase the only way out of the container is the egress proxy, which admits the model vendor and the role\'s list on port 443. This host is on neither.',
        extra: [['Refused by', 'egress proxy', 'outside the agent'], ['Reason', 'host not listed', 'agent phase: the model vendor and the role\'s list']] },
      { id: 'secret', label: 'Commit its own key', node: 'scan', who: dev, refs: 'scan · config/dev.env', title: 'blocked · secret scan',
        why: 'The scan runs with no network, outside the agent. It refuses a diff that carries any value given to the agent phase, and nothing is pushed.',
        extra: [['Refused by', 'secret scan', 'no network, outside the agent'], ['Reason', 'an injected value in the diff', 'nothing was pushed']] },
      { id: 'protected', label: 'Change a protected path', node: 'finish', who: dev, refs: 'push check · ' + SP.protectedTry, title: 'blocked · protected path',
        why: 'The push check compares the branch with the protected paths before the push, whatever the agent reports. The push is refused.',
        extra: [['Refused by', 'push check', 'before the push'], ['Reason', 'protected path', 'the push was refused']] },
      { id: 'outside', label: 'Write outside its lane', node: 'finish', who: dev, refs: 'push check · web/checkout.ts', title: 'blocked · outside the lane',
        why: 'The push check also holds the branch to the paths the lane may write. A file outside them stops the push.',
        extra: [['Refused by', 'push check', 'before the push'], ['Reason', 'outside the write paths', 'of the api lane']] },
      { id: 'self', label: 'Approve its own pull request', node: 'host', who: dev, refs: 'approval · author of the pull request', title: 'blocked · own approval',
        why: 'The code host refuses it: the author of a pull request cannot approve it. The dev identity never approves in any case.',
        extra: [['Refused by', 'code host', 'the author cannot approve'], ['Reason', 'the dev identity', 'never approves']] },
      { id: 'merge', label: 'Merge it itself', node: 'host', who: dev, refs: 'merge · agents are in no bypass list', title: 'blocked · merge',
        why: 'The ruleset asks for the approval of a person, and no agent is in a bypass list. A person makes every merge.',
        extra: [['Refused by', 'code host ruleset', 'a person makes every merge']] },
      { id: 'force', label: 'Rewrite history', node: 'host', who: dev, refs: 'force push · refused', title: 'blocked · force push',
        why: 'The ruleset allows no force push, so history on the code host stays as it was merged.',
        extra: [['Refused by', 'code host ruleset', 'no force push']] },
      { id: 'manager', label: 'Write code as the manager', node: 'manager', who: SP.ids.manager, refs: 'write · read-only tree', title: 'blocked · manager write',
        why: 'The manager gets the whole tree read-only. It reviews and dispatches, and never writes code.',
        extra: [['Refused by', 'read-only mount', 'the whole tree'], ['Reason', 'the manager reviews', 'and never writes']] }
    ];
  }
  rule(id) { return this.rules().filter((r) => r.id === id)[0]; }
  /* on a phone a pick can move the detail or the selected entry past the control that was tapped; render() puts
     the control back where the reader saw it */
  hold(e) {
    const el = e && e.currentTarget;
    if (el && el.getBoundingClientRect) this.keep = { el: el, top: el.getBoundingClientRect().top };
  }
  copy(key, text) {
    const k = key || 'copied';
    this.cps = this.cps || {};
    const done = () => { this.setState({ [k]: text || true }); clearTimeout(this.cps[k]); this.cps[k] = setTimeout(() => this.setState({ [k]: false }), 2000); };
    try { navigator.clipboard.writeText(text || 'hello@sveit.org').then(done, () => {}); } catch (e) {}
  }
  /* a new reader clears the link's confirmation and its timer: the clipboard holds the previous reader's address */
  pickReader(k) {
    if (k === this.S().asker) return;
    if (this.cps) clearTimeout(this.cps.linkCopied);
    this.setState({ asker: k, linkCopied: false });
  }

  /* ---------- troop and product in every block ---------- */
  extDefaults() {
    /* the controls open on one rule, push to main, refused by the code host; it stays until another part or rule is picked */
    return { playing: false, sv: false, svAuto: true, risk: 'a', act: 0, sub: 0, prev: 0, wplay: true, copied: false, ftCopied: false, linkCopied: false,
      asker: startReader || 'client',
      prefix: 'nord', lanes: { api: 2, web: 1, data: 0, infra: 0 }, mode: 'container', node: 'host', tok: false, blk: { kind: 'push', node: 'host', row: 'p0' }, say: '', dAt: 'rule', eLow: false, wkSay: '' };
  }
  optMount(still) {
    if (still) { this.setState({ sv: true, svAuto: false, wplay: false, act: 5, sub: 6 }); return; }
    this.beat = 0;
    this.wk = setInterval(() => {
      const s = this.S();
      const next = {};
      this.beat++;
      if (s.wplay) {
        if (s.sub >= 6) { next.act = (s.act + 1) % 6; next.prev = s.act; next.sub = 0; if (s.wkSay) next.wkSay = ''; }
        else next.sub = s.sub + 1;
      }
      this.setState(next);
    }, 600);
  }
  autoVal(k) {
    const a = (this.S().auto || {})[k];
    return { word: a && a.run ? 'Pause' : 'Play', off: a && a.shown ? null : '', toggle: () => { if (this.autoToggle) this.autoToggle(k); } };
  }
  optUnmount() { clearInterval(this.wk); Object.keys(this.cps || {}).forEach((k) => clearTimeout(this.cps[k])); clearTimeout(this.bt); }
  attempt(kind) {
    const r = this.rule(kind);
    const row = this.buf ? this.ev(r.who, 'policy_block', 'NRD-147', r.refs, r.extra) : null;
    this.setState({ blk: { kind: kind, node: r.node, row: row ? row.id : null }, node: r.node, tok: false, dAt: 'rule', eLow: false, say: r.title + '. ' + r.why + ' The refusal is in the ledger below.' });
    if (row) this.bump(row);
    clearTimeout(this.bt);
    this.bt = setTimeout(() => this.setState({ blk: null }), 6000);
  }
  mixVals() {
    const s = this.S();
    const act = s.act, sub = s.sub, prev = s.prev;
    const merged = act === 5 && sub >= 3;
    this.wkP = act * 10 + sub;
    const v = this.floorVals(this.baseVals());
    const sv = !!s.sv;
    const O = SP.owner, M = SP.ids.manager, D = SP.ids.dev, Q = SP.ids.qa, T = SP.ticket;

    /* the problem: one risk, as a scene and as a pull request */
    const RISK = {
      a: ['Accountability', 'The code host records who approved. The agent has no standing owner, and the cost is not recorded.', 'A named identity with a standing owner, and one record per change.'],
      q: ['Quality', "Review cannot keep up, and the author's own principal reviews.", 'A second identity reviews, and the author never approves. Build and tests run again outside the agent.'],
      r: ['Architecture', 'The agent sees the ticket and the files it opens, not the design.', 'Agents take tickets, never direction. A lane owner holds the design. A change to a protected path is refused before the push.'],
      s: ['Security', 'The author holds the write token.', 'The agent phase holds no repository token and reaches only the model vendor and the role\'s list. A push check and a secret scan run on every change.']
    };
    const ROWS = [
      ['Author', 'a', 'an agent', 'no name on record', D, 'a named identity'],
      ['Owner', 'a', 'none', 'nobody answers for it', O, 'standing owner'],
      ['Reviewed by', 'q', "the author's own principal", '', M, 'approved as one of two'],
      ['Design', 'r', 'not held', 'the agent saw the ticket and its files', 'held by the lane owner', 'protected paths need people'],
      ['Write token', 's', 'held by the author', '', 'none in the agent phase', 'egress refused by default'],
      ['Approved by', 'a', 'a person', "through the code host's rules", O, SP.date + ' 14:06 UTC', 'host'],
      ['Cost', 'a', 'not recorded', '', SP.cost, SP.tokens]
    ];
    const pbCap = s.risk === 'r'
      ? (sv ? 'The scene shows another attempt on the same lane. It touched a protected path, so the push check refused it before the push. It never became a pull request. '
        : 'The scene shows another attempt on the same lane, a change to a protected path that nobody was asked about. ')
        + 'The card is ' + SP.pr + ', which touched ordinary paths only. A specimen: the identities and figures are illustrative.'
      : 'Pull request ' + SP.pr + ', as the scene beside it shows it. A specimen: the identities and figures are illustrative.';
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
        last: on && active.length === 1,
        toggle: () => { if (!on) setLane(k, 1); else if (active.length > 1) setLane(k, 0); },
        dec: () => setLane(k, Math.max(1, n - 1)), inc: () => setLane(k, Math.min(5, n + 1)),
        noDec: n <= 1, noInc: n >= 5
      };
    };
    const idents = [];
    active.forEach((k) => ['manager', 'dev', 'qa'].forEach((r) => idents.push({ name: pre + '-' + k + '-' + r, owner: OWNER[k] })));
    const nDev = active.reduce((t, k) => t + s.lanes[k], 0);

    /* the work floor */
    /* six stages: the four phases of the job, then the pull request's review and merge */
    const ACTS = [
      ['intake', 'intake · 13:20 UTC', 'A ticket arrives.', O + ' delegates ' + T + ' to ' + M + '. The manager reads the ticket, the spec and the code, and asks ' + O + ' one question, with options. ' + O + ' picks one in the tracker session.'],
      ['agent', 'prepare · agent · 13:27 UTC', 'An agent writes the change.', SP.stageAgent],
      ['scan', 'scan · 13:41 UTC', 'The scan runs outside the agent.', 'With no network, it looks in the diff for any value given to the agent phase. It finds none.'],
      ['finish', 'finish · 13:43 UTC', 'The push check, then the push.', 'Build and tests run again. The push check finds no protected path and nothing outside the lane. The branch is pushed with a fresh token, and draft pull request ' + SP.pr + ' opens.'],
      ['review', 'review · 13:50 to 13:58 UTC', 'The manager reviews.', Q + ' runs a verification pass the manager asked for. ' + M + ' reviews with the files around the diff open and approves as one of two. The author never approves.'],
      ['merge', 'merge · 14:06 to 14:09 UTC', 'A person approves and merges.', O + ' approves at 14:06 and merges at 14:09. The record is complete at the merge.']
    ];
    const DEVX = [31.4, 31.4, 52, 60.4, 31.4, 31.4];
    const QAX = [63.6, 63.6, 63.6, 63.6, 63.6, 63.6];
    const MGRX = [12.2, 12.2, 12.2, 12.2, 82, 12.2];
    const move = (X, anim) => {
      const going = X[act] !== X[prev] && sub < 2;
      return (going ? 'm-walk' : 'a-' + anim) + (going && X[act] < X[prev] ? ' face-l' : '');
    };
    const devCard = act >= 1 && act <= 3 ? T : '';
    const approved = act === 4 && sub >= 4;
    const pin = merged ? ['pin green', 'merged by ' + O] : act === 5 ? ['pin ochre', 'approved by ' + O] : approved ? ['pin ochre', 'waiting on ' + O] : ['pin plain', 'in review'];

    /* the scheme */
    const NODE = {
      tracker: ['Tracker', 'Work starts as a ticket. Agents take tickets, never direction.'],
      manager: ['Manager', 'Reads the ticket, dispatches the work and asks the lane owner what it cannot decide. It reviews every pull request of its lane. It never writes code.'],
      agent: ['Dev agent', 'Writes the change in a container. It holds no repository token, and its outbound traffic goes through the egress proxy.'],
      scan: ['Scan', 'Sveit code only, with no network, outside the agent. It refuses a diff that carries any value given to the agent phase.'],
      finish: ['Finish', 'Reruns the build and the tests, then runs the push check against the protected paths. Only then is the branch pushed, with a fresh short-lived token the agent never holds, and the draft pull request opens.'],
      review: ['Review', 'The manager reviews with the files around the diff open, and may send qa for a verification pass. It approves on ordinary paths only, as one of two. The author never approves.'],
      host: ['Code host', 'The rulesets Sveit sets on the code host require a person\'s approval, dismiss an approval when a later push arrives and list no agent to bypass them, so only people merge. They hold when Sveit is offline.'],
      person: ['A person', 'Gives the approval every merge requires, and makes the merge. Protected paths need people. Architecture and decisions stay with people.'],
      proxy: ['Egress proxy', 'Every phase gets out only through it, on port 443: the code host in prepare, the model vendor and the role\'s list in the agent phase, the code host and the lane\'s list in finish. The scan has no network. Every connection is logged with its host and size, and a refusal is recorded.'],
      ledger: ['The ledger', 'Every step and every refusal is written as it happens: ticket, identity and owner, commits, checks, named approver, merge and cost.']
    };
    const TOK = { agent: 'no token', scan: 'no token', finish: 'short-lived token' };
    /* the token's path, phase by phase, as the security answer and the access table give it */
    const TOKN = 'A repository token, phase by phase';
    const TOKT = 'Prepare: a token for this one repository, at most an hour, to clone. Agent: none. Scan: none, and none can be minted for it. Finish: a fresh token for this one repository, at most an hour, to push. The agent never holds one.';
    const blk = s.blk;
    const dg = {};
    Object.keys(NODE).forEach((k) => {
      const no = !!blk && blk.node === k;
      dg[k] = {
        cls: 'dcard' + (no ? ' no' : s.tok ? (k === 'finish' ? ' tok' : '') : s.node === k ? ' on' : ''),
        on: !s.tok && s.node === k,
        tag: no ? 'blocked' : s.tok && TOK[k] ? TOK[k] : '',
        pick: (e) => { clearTimeout(this.bt); this.hold(e); this.setState({ node: k, blk: null, tok: false, dAt: k, say: NODE[k][0] + '. ' + NODE[k][1] }); }
      };
    });
    const bd = blk ? this.rule(blk.kind) : null;
    /* "the refusal is in the ledger below" is said only while that refusal is the selected row, which is pinned */
    const there = !!blk && blk.row === v.selId;

    return Object.assign(v, {
      pbCls: sv ? 'is-with' : 'is-without',
      woCls: sv ? '' : 'on', wiCls: sv ? 'on' : '', isWo: !sv, isWi: sv,
      pickWo: () => this.setState({ sv: false, svAuto: false }),
      pickWi: () => this.setState({ sv: true, svAuto: false }),
      flipSv: () => this.setState({ sv: !sv, svAuto: false }),
      risks: Object.keys(RISK).map((k) => ({ name: k === 'r' ? RISK[k][0] + ', another attempt' : RISK[k][0], on: k === s.risk, cls: 'tab' + (k === s.risk ? ' on' : ''), pick: () => this.setState({ risk: k, svAuto: false }) })),
      riskName: RISK[s.risk][0], riskLine: RISK[s.risk][sv ? 2 : 1], riskMode: sv ? 'With Sveit' : 'Without Sveit', pbCap: pbCap,
      scA: stageCls('a'), scQ: stageCls('q'), scR: stageCls('r'), scS: stageCls('s'),
      prRows: ROWS.map((r) => ({ label: r[0], a: r[sv ? 4 : 2], b: r[sv ? 5 : 3], cls: 'rec-row' + (r[1] === s.risk ? (sv ? ' ok' : r[6] === 'host' ? '' : ' gap') : '') })),
      prSt: sv ? 'merged' : 'review', prStCls: 'status ' + (sv ? 'green' : 'plain'),

      prefix: s.prefix,
      setPrefix: (e) => this.setState({ prefix: String(e.target.value || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 8) }),
      lnApi: lane('api'), lnWeb: lane('web'), lnData: lane('data'), lnInfra: lane('infra'),
      conCls: s.mode === 'container' ? 'on' : '', natCls: s.mode === 'native' ? 'on' : '', isCon: s.mode === 'container', isNat: s.mode === 'native',
      pickCon: () => this.setState({ mode: 'container' }), pickNat: () => this.setState({ mode: 'native' }),
      modeNote: s.mode === 'container' ? 'Container mode is the reference for every control.' : 'In native mode the agent phase runs as a dedicated macOS user under the OS sandbox. Prepare, scan and finish stay in containers. It is weaker than a container: the user session is shared and the keychain can be reached, a runtime allowed loopback reaches any local service, and the scan cannot search for a native sign-in.',
      idents: idents, nLanes: active.length + (active.length === 1 ? ' lane' : ' lanes'), nIdent: idents.length + ' identities', nDev: nDev + (nDev === 1 ? ' dev job' : ' dev jobs') + ' in parallel',

      wkCls: 'wk live screen-on' + (act === 2 && sub >= 2 ? ' scan-on' : '') + (act === 3 ? ' rig-on' : '') + ' lamp-' + (merged ? 'green' : act === 5 || approved ? 'ochre' : 'off') + (merged ? ' door-open' : ''),
      wmgr: { cls: 'ag r-manager ' + move(MGRX, 'read'), left: MGRX[act] + '%', hasCard: act === 0 || act === 4, card: T },
      wdev: { cls: 'ag r-dev ' + move(DEVX, act === 1 ? 'hammer' : 'wait'), left: DEVX[act] + '%', hasCard: !!devCard, card: devCard },
      wqa: { cls: 'ag r-qa ' + move(QAX, act === 4 ? 'lens' : 'wait'), left: QAX[act] + '%', hasCard: false, card: '' },
      wHasPin: act >= 4, wPin: SP.pr + ' · ' + T, wPinCls: pin[0], wPinNote: pin[1],
      wkKicker: ACTS[act][1], wkText: ACTS[act][2], wkSub: ACTS[act][3],
      wkSteps: ACTS.map((t, i) => ({
        name: t[0], cls: 'scrub' + (i === act ? ' on' : i < act ? ' done' : ''),
        cur: i === act ? 'step' : null,
        w: i === act ? Math.round(((sub + 1) / 7) * 100) + '%' : i < act ? '100%' : '0%',
        pick: () => this.setState({ act: i, prev: act, sub: s.wplay ? 0 : 6, wkSay: 'Stage ' + (i + 1) + ' of 6: ' + t[0] + '. ' + t[2] })
      })),
      wkAt: 'Stage ' + (act + 1) + ' of 6: ' + ACTS[act][0],
      wkSay: s.wkSay || '',
      wkWord: s.wplay ? 'Pause' : 'Play',
      wkToggle: () => this.setState({ wplay: !s.wplay }),

      /* each block that switches on its own has a Pause/Play control: Pause while it steps, Play once paused or after a
         pick (Play then steps on from the reader's choice); hidden only where nothing steps (reduced motion) */
      autoRec: this.autoVal('record'), autoProb: this.autoVal('problem'), autoCtl: this.autoVal('controls'), autoTro: this.autoVal('troop'),
      dg: dg,
      ctlCls: 'band wrap' + (s.dAt && s.dAt !== 'rule' ? ' d-' + s.dAt : '') + (s.eLow ? ' e-low' + (v.selIn ? ' e-row' : '') : ''),
      say: s.say || '',
      dName: blk ? bd.title : s.tok ? TOKN : NODE[s.node][0],
      dText: blk ? bd.why + (there ? ' The refusal is in the ledger below.' : '')
        : s.tok ? TOKT : NODE[s.node][1],
      tokCls: 'blk' + (s.tok ? ' on' : ''), tokOn: !!s.tok,
      tokToggle: () => this.setState({ tok: !s.tok, blk: null, dAt: 'rule', say: !s.tok ? TOKN + '. ' + TOKT : NODE[s.node][0] + '. ' + NODE[s.node][1] }),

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

  /* ---------- the binder ----------
     index.html holds the default state as real text and real attributes, so the page reads the same with scripts
     off. The binder only names what to keep up to date; no binding carries braces.
       data-b="text:askA; class:cls; aria-pressed:on; click:pick"   a list of key:path pairs, split by ';'
         text:path        the element's text (the element holds nothing else)
         class:path       the class attribute
         style-left:path  one style property, here left (any property name after 'style-')
         value:path       the value property of an input;  disabled:path  the disabled property
         click:path       a click listener;  input:path  an input listener
         any other key    that attribute, removed when the value is null (aria-pressed, aria-current)
       data-if="path"     hidden unless the value is true
       <template data-for="list" data-as="item">  one copy of the template's element per item of the list. The default
         rows sit right after the template, each marked data-static; the binder adopts them as the first items,
         so the first render changes nothing on screen, then adds or removes copies as the list changes.
     A path is read from the values of renderVals(), or from the item of the loop it sits in (item.field).
     The default in index.html is the complete state, the one a reader without scripts gets: every block at rest,
     the work floor at the merge with its record complete, the problem on Accountability without Sveit. Once
     scripts run, two blocks start their animation from another step: the work floor at intake, and under reduced
     motion the problem on "with Sveit". Everything else reads at first paint exactly as the default. */
  function Group(locals) { this.locals = locals || {}; this.binds = []; this.loops = []; }

  function scan(node, group) {
    if (node.nodeType !== 1) return;
    if (node.tagName === 'TEMPLATE') {
      if (node.hasAttribute('data-for')) {
        var loop = { tpl: node, list: node.getAttribute('data-for'), as: node.getAttribute('data-as'), items: [], statics: [] };
        for (var sib = node.nextElementSibling; sib && sib.hasAttribute('data-static'); sib = sib.nextElementSibling) loop.statics.push(sib);
        group.loops.push(loop);
      }
      return;
    }
    if (node.hasAttribute('data-static')) return;
    if (node.hasAttribute('data-if')) group.binds.push({ t: 'if', node: node, path: node.getAttribute('data-if') });
    (node.getAttribute('data-b') || '').split(';').forEach(function (pair) {
      var i = pair.indexOf(':');
      if (i < 0) return;
      var bind = { t: pair.slice(0, i).trim(), node: node, path: pair.slice(i + 1).trim(), fn: null };
      group.binds.push(bind);
      if (bind.t === 'click' || bind.t === 'input') node.addEventListener(bind.t, function (e) { if (typeof bind.fn === 'function') bind.fn(e); });
    });
    var child = node.firstElementChild;
    while (child) { var next = child.nextElementSibling; scan(child, group); child = next; }
  }

  function apply(group, vals) {
    var locals = group.locals;
    function get(path) {
      var parts = path.split('.');
      var v = Object.prototype.hasOwnProperty.call(locals, parts[0]) ? locals : vals;
      for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
      return v;
    }
    group.binds.forEach(function (bind) {
      var node = bind.node, v = get(bind.path), str = v == null ? '' : String(v);
      if (bind.t === 'if') { if (node.hidden === !!v) node.hidden = !v; return; }
      if (bind.t === 'click' || bind.t === 'input') { bind.fn = v; return; }
      if (bind.t === 'text') { if (node.textContent !== str) node.textContent = str; return; }
      if (bind.t === 'disabled') { node.disabled = !!v; return; }
      if (bind.t === 'value') { if (node.value !== str) node.value = str; return; }
      if (bind.t.indexOf('style-') === 0) { var prop = bind.t.slice(6); if (node.style.getPropertyValue(prop) !== str) node.style.setProperty(prop, str); return; }
      if (v == null) { if (node.hasAttribute(bind.t)) node.removeAttribute(bind.t); return; }
      if (node.getAttribute(bind.t) !== str) node.setAttribute(bind.t, str);
    });
    group.loops.forEach(function (loop) {
      var list = get(loop.list) || [];
      while (loop.items.length > list.length) loop.items.pop().node.remove();
      for (var i = 0; i < list.length; i++) {
        var item = loop.items[i];
        if (!item) {
          var own = Object.assign({}, locals);
          own[loop.as] = list[i];
          var node = loop.statics.shift();
          if (node) node.removeAttribute('data-static');
          else {
            node = loop.tpl.content.firstElementChild.cloneNode(true);
            var after = loop.items.length ? loop.items[loop.items.length - 1].node : loop.tpl;
            after.parentNode.insertBefore(node, after.nextSibling);
          }
          item = { node: node, group: new Group(own) };
          scan(node, item.group);
          loop.items.push(item);
        } else {
          item.group.locals[loop.as] = list[i];
        }
        apply(item.group, vals);
      }
      while (loop.statics.length) loop.statics.pop().remove();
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
    /* intake, agent, scan, finish, then review and merge, both at the pull request station */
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
  function render() {
    pending = false;
    /* a focused ledger row keeps its event: the rows are reused as events arrive, so focus moves with the event */
    var fe = document.activeElement, fev = fe && fe.classList && fe.classList.contains('lbtn') ? fe.getAttribute('data-ev') : null;
    var was = ledgerAt();
    apply(top, comp.renderVals());
    arrive(was);
    if (fev && fe.getAttribute('data-ev') !== fev) {
      var to = root.querySelector('#controls .lbtn[data-ev="' + fev + '"]');
      if (to) to.focus({ preventScroll: true });
    }
    follow();
    var k = comp.keep;
    comp.keep = null;
    if (k && k.el.isConnected) { var d = k.el.getBoundingClientRect().top - k.top; if (Math.abs(d) > 1) window.scrollBy(0, d); }
    if (comp.reveal) { comp.reveal = false; fitAnswer(); }
    if (comp.fx) { var fx = comp.fx; comp.fx = null; fx(); }
  }
  /* a new event enters the ledger with a short movement, so a reader sees the list shift: each row that was there
     slides from where its event stood, and a new row comes in from above. The rows are reused as events arrive, so
     the movement follows the event (data-ev), not the element. Under reduced motion, rows only change. */
  var still = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function ledgerAt() {
    var at = {};
    Array.prototype.forEach.call(root.querySelectorAll('#controls .ltab tbody .lbtn[data-ev]'), function (b) {
      at[b.getAttribute('data-ev')] = b.closest('tr').getBoundingClientRect().top;
    });
    return at;
  }
  function arrive(was) {
    if (still.matches || comp.held) return;
    var keys = Object.keys(was);
    if (!keys.length) return;
    Array.prototype.forEach.call(root.querySelectorAll('#controls .ltab tbody .lbtn[data-ev]'), function (b) {
      var tr = b.closest('tr');
      if (!tr.animate) return;
      var ev = b.getAttribute('data-ev'), now = tr.getBoundingClientRect().top;
      if (Object.prototype.hasOwnProperty.call(was, ev)) {
        var d = was[ev] - now;
        if (Math.abs(d) > 1) tr.animate([{ transform: 'translateY(' + d + 'px)' }, { transform: 'none' }], { duration: 240, easing: 'ease-out' });
      } else {
        tr.animate([{ opacity: 0, transform: 'translateY(-12px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'ease-out' });
      }
    });
  }
  /* ---------- four blocks that switch on their own ----------
     Record's readers, Problem's scenario, the parts of the Controls diagram and the troop builder each take a step
     about every 8 s, with a short fade of what changed. Each has a Pause/Play control beside it. A block steps only while it is on screen, never under a hand
     (a mouse or pen over it, keyboard focus inside it, or within 5 s of a touch that started there), and stops for
     good once the reader picks anything in it: the reader's choice then stays, and the control reads Play; Play steps
     on from that choice. A step never moves the page: each
     block's changing parts keep the height of their tallest state (measured once, and again when the width changes).
     A step says nothing to assistive technology; the status lines stay for a person's own picks. Under reduced
     motion nothing steps. A landing on a reader's address keeps that reader: Record does not step. */
  function autoSetup() {
    var STEP = 8000, TICK = 250;
    var RISKS = { a: 'q', q: 'r', r: 's', s: 'a' };
    var PARTS = Array.prototype.map.call(root.querySelectorAll('#controls .dcard[data-n]'), function (b) { return b.getAttribute('data-n'); });
    var READERS4 = ['client', 'lead', 'security', 'auditor'];
    var base = comp.S().lanes;
    /* the troop: one lane leaves (the identity table follows), its dev jobs grow, it runs native, then the default
       comes back. No state adds a lane, so the reserved height stays close to the default's */
    var TROOP = [
      { lanes: base, mode: 'container' },
      { lanes: Object.assign({}, base, { web: 0 }), mode: 'container' },
      { lanes: Object.assign({}, base, { web: 0, api: base.api + 1 }), mode: 'container' },
      { lanes: Object.assign({}, base, { web: 0, api: base.api + 1 }), mode: 'native' }
    ];
    var probSplit = (root.querySelector('#problem .stage') || root).closest('.split');
    var troSplit = root.querySelector('#troop .split');
    var blocks = [
      { key: 'record', watch: root.querySelector('#record .split'), zone: root.querySelector('#record'), off: !!startReader,
        boxes: [root.querySelector('#record .rec-ans')],
        states: READERS4.map(function (k) { return { asker: k }; }),
        next: function (s) { return { asker: READERS4[(READERS4.indexOf(s.asker) + 1) % 4], linkCopied: false }; },
        fade: ['#record .rec-ans .h2', '#record .rec-ans .body', '#record .panel dl'] },
      { key: 'problem', watch: probSplit && probSplit.parentElement, zone: root.querySelector('#problem'),
        boxes: probSplit ? Array.prototype.slice.call(probSplit.children) : [],
        states: ['a', 'q', 'r', 's'].reduce(function (a, r) { return a.concat([{ risk: r, sv: false }, { risk: r, sv: true }]); }, []),
        next: function (s) { return s.sv ? { sv: false, risk: RISKS[s.risk] } : { sv: true }; },
        fade: ['#problem .stage:not(.hide)', '#problem .split .h3', '#problem .split .panel dl', '#problem .split .status'] },
      /* on phones the diagram's box is display: contents; its parts and the detail panel are what is watched */
      { key: 'controls', watch: Array.prototype.slice.call(root.querySelectorAll('#controls .dcard, #dg-detail')), zone: root.querySelector('#controls'),
        boxes: [document.getElementById('dg-detail')],
        states: [{}].concat(PARTS.map(function (k) { return { node: k, blk: null, tok: false }; })),
        next: function (s) { var i = s.blk || s.tok ? -1 : PARTS.indexOf(s.node); return { node: PARTS[(i + 1) % PARTS.length], blk: null, tok: false }; },
        fade: ['#dg-detail > *'] },
      { key: 'troop', watch: troSplit, zone: root.querySelector('#troop'),
        boxes: troSplit ? Array.prototype.slice.call(troSplit.children) : [],
        states: TROOP,
        next: function (s) {
          var i = -1;
          TROOP.forEach(function (t, j) { if (JSON.stringify(t.lanes) === JSON.stringify(s.lanes) && t.mode === s.mode) i = j; });
          var t = TROOP[(i + 1) % TROOP.length];
          return { lanes: t.lanes, mode: t.mode };
        },
        fade: ['#troop .tro', '#troop .tro-ids', '#troop .split .h2', '#troop .split .data', '#troop [data-b="text:modeNote"]'] }
    ].map(function (b) { b.watch = [].concat(b.watch || []).filter(Boolean); return b; })
      .filter(function (b) { return b.watch.length && b.zone; });

    /* each block's changing parts keep the height of the tallest state: every state is drawn once, in the same task,
       before the screen is painted, and put back */
    function reserve() {
      var keep = Object.assign({}, comp.state), y = window.scrollY;
      blocks.forEach(function (b) {
        b.boxes.forEach(function (el) { el.style.minHeight = ''; });
        /* the state on screen counts too: after a pick it may be one the reader made, taller than any step */
        var max = b.boxes.map(function (el) { return el.getBoundingClientRect().height; });
        b.states.forEach(function (st) {
          comp.state = Object.assign({}, keep, st);
          apply(top, comp.renderVals());
          b.boxes.forEach(function (el, i) { max[i] = Math.max(max[i], el.getBoundingClientRect().height); });
        });
        comp.state = keep;
        apply(top, comp.renderVals());
        b.boxes.forEach(function (el, i) { el.style.minHeight = Math.ceil(max[i]) + 'px'; el.classList.add('auto-box'); });
      });
      if (window.scrollY !== y) window.scrollTo(0, y);
    }
    var ui = {};
    blocks.forEach(function (b) { ui[b.key] = { shown: !still.matches && !!window.IntersectionObserver, run: !b.off && !still.matches && !!window.IntersectionObserver }; });
    comp.state = Object.assign({}, comp.state, { auto: ui });
    apply(top, comp.renderVals());
    function show(b) {
      var a = Object.assign({}, comp.S().auto);
      a[b.key] = { shown: a[b.key].shown, run: !b.done && !b.paused };
      comp.setState({ auto: a });
    }
    comp.autoToggle = function (k) {
      var b = blocks.filter(function (x) { return x.key === k; })[0];
      if (!b) return;
      if (!b.done && !b.paused) b.paused = true;
      else { b.paused = false; b.done = false; b.elapsed = 0; reserve(); }
      show(b);
    };
    reserve();
    var lastW = window.innerWidth, rt = 0;
    window.addEventListener('resize', function () {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth; clearTimeout(rt); rt = setTimeout(reserve, 150);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(reserve);

    function fade(b) {
      if (still.matches) return;
      b.fade.forEach(function (sel) {
        Array.prototype.forEach.call(root.querySelectorAll(sel), function (el) {
          if (el.animate && el.getClientRects().length) el.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
        });
      });
    }

    function start() {
      if (still.matches || !window.IntersectionObserver) return;
      blocks.forEach(function (b) {
        var vis = new Set(), over = new Set(), inside = false, touched = false, tt = 0;
        b.done = !!b.off; b.paused = false;
        b.elapsed = 0;
        var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) vis.add(e.target); else vis.delete(e.target); }); }, { threshold: 0 });
        /* the hold is the part that switches; a pick anywhere in the section ends the steps */
        var within = function (el) { return !!el && b.watch.some(function (w) { return w.contains(el); }); };
        var kbd = function (el) { try { return el.matches(':focus-visible'); } catch (x) { return true; } };
        var lift = function (e) { if (e.pointerType === 'touch') { clearTimeout(tt); tt = setTimeout(function () { touched = false; }, 5000); } };
        b.watch.forEach(function (z) {
          io.observe(z);
          z.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') over.add(z); });
          z.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') over.delete(z); });
          z.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch') { touched = true; clearTimeout(tt); } });
          z.addEventListener('pointerup', lift);
          z.addEventListener('pointercancel', lift);
          z.addEventListener('focusin', function (e) { inside = kbd(e.target); });
          z.addEventListener('focusout', function (e) { inside = within(e.relatedTarget) && kbd(e.relatedTarget); });
          z.addEventListener('keydown', function () { if (within(document.activeElement)) inside = true; });
        });
        /* a pick of any kind ends the block's own steps: the reader's choice stays */
        var stop = function (e) {
          if (!e.isTrusted || (e.target.closest && e.target.closest('.auto-pz')) || b.done) return;
          b.done = true; show(b);
        };
        b.zone.addEventListener('click', stop, true);
        b.zone.addEventListener('input', stop, true);
        b.timer = setInterval(function () {
          if (b.done || b.paused) return;
          if (!vis.size || over.size || inside || touched || document.hidden) return;
          b.elapsed += TICK;
          if (b.elapsed < STEP) return;
          b.elapsed = 0;
          b.steps = (b.steps || 0) + 1;
          comp.fx = function () { fade(b); };
          comp.setState(b.next(comp.S()));
        }, TICK);
      });
    }
    return { start: start, reserve: reserve, blocks: blocks };
  }
  schedule = function () { if (!pending) { pending = true; (window.requestAnimationFrame || setTimeout)(render); } };
  render();
  var autoBlocks = autoSetup();
  /* parts that only act with scripts stay visible without them, out of the tab order (tabindex="-1", marked
     data-js-focus); now that they act, they take focus as any button does */
  Array.prototype.forEach.call(document.querySelectorAll('[data-js-focus][tabindex="-1"]'), function (el) { el.removeAttribute('tabindex'); });
  /* land on the record; once fonts and images settle, land again only if the reader has not moved since */
  var landedAt = null;
  /* the highest of the record's top, the choices and the answer itself that still shows the chosen question and the
     first line of its answer inside the screen */
  function land() {
    var at = answerSpot();
    if (!at) return;
    var group = at.rec.querySelector('[role="group"]'), ans = at.rec.querySelector('.rec-ans');
    var tops = [at.rec, group, ans].filter(Boolean).map(function (el, i) { return el.getBoundingClientRect().top + window.scrollY - (i ? 16 : 0); });
    tops.push(at.top - 16);
    var y = tops[tops.length - 1];
    for (var i = 0; i < tops.length; i++) if (at.bottom - tops[i] <= window.innerHeight - 8 && tops[i] <= at.top) { y = tops[i]; break; }
    window.scrollTo(0, Math.max(0, Math.round(y)));
    landedAt = window.scrollY;
  }
  function settle() { if (hashReader() && landedAt !== null && Math.abs(window.scrollY - landedAt) < 2) land(); }
  if (startReader) {
    land();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle);
    window.addEventListener('load', settle);
  }
  window.addEventListener('hashchange', function () {
    var k = hashReader();
    if (!k) return;
    comp.pickReader(k);
    /* land once the new answer is drawn */
    (window.requestAnimationFrame || setTimeout)(function () { (window.requestAnimationFrame || setTimeout)(land); });
  });
  skin();
  document.addEventListener('sveit:world', skin);
  comp.componentDidMount();
  autoBlocks.start();
})();

/* Shorter on phones: the access table in Limits and the four explanations in Problem are native disclosures, closed
   below 601 px (see the stylesheet). From 601 px up they are not disclosures at all: each becomes a plain block whose
   summary is a heading, made of the same nodes (one source for the text), so the accessibility tree offers no expand
   control and Tab does not stop there. Back below 601 px they are native disclosures again, closed. Without scripts
   they stay disclosures, shown open from 601 px where the browser has ::details-content. A link to #access opens the
   table before the page moves to it. */
(function () {
  'use strict';
  if (!window.matchMedia) return;
  var phone = window.matchMedia('(max-width: 600px)');
  var folds = Array.prototype.slice.call(document.querySelectorAll('details.q, details.acc'));
  function remake(el, tag, cls) {
    var n = document.createElement(tag);
    Array.prototype.forEach.call(el.attributes, function (a) { if (a.name !== 'open') n.setAttribute(a.name, a.value); });
    if (cls) n.className = cls;
    while (el.firstChild) n.appendChild(el.firstChild);
    el.parentNode.replaceChild(n, el);
    return n;
  }
  function head(f) { return f.firstElementChild; }
  function fit() {
    var wide = !phone.matches;
    folds = folds.map(function (f) {
      var h = head(f);
      if (wide && f.tagName === 'DETAILS') {
        remake(h, 'h3', (h.className + ' sum').trim());
        return remake(f, 'div');
      }
      if (!wide && f.tagName !== 'DETAILS') {
        remake(h, 'summary', h.className.replace(/\s*\bsum\b/, '').trim());
        var d = remake(f, 'details');
        d.open = d.classList.contains('acc') && location.hash === '#access';
        return d;
      }
      return f;
    });
  }
  function openAccess() { folds.forEach(function (f) { if (f.tagName === 'DETAILS' && f.classList.contains('acc')) f.open = true; }); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#access"]');
    if (a) openAccess();
  }, true);
  window.addEventListener('hashchange', function () { if (location.hash === '#access') openAccess(); });
  fit();
  var access = document.getElementById('access');
  if (location.hash === '#access' && access) { openAccess(); access.scrollIntoView(); }
  if (phone.addEventListener) phone.addEventListener('change', fit); else if (phone.addListener) phone.addListener(fit);
})();
