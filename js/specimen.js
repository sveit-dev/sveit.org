/* Sveit site: the specimen, defined once. The hero ledger, the problem, the work floor, the controls and the record
   all read this one change. Project nord, lane api, owner k.vale, the identities, times and figures are invented.
   The specimen's own times are 2 December 2026, UTC. The hero ticker and the controls ledger run on a replay clock,
   counted from the start of the replay, so a replayed event never shows today's date as if it were recorded. */
window.SVEIT_SPECIMEN = (function () {
  'use strict';

  var owner = 'k.vale';
  var ids = { manager: 'nord-api-manager', dev: 'nord-api-dev', qa: 'nord-api-qa' };
  var date = '2026-12-02';

  /* the change: ticket NRD-144, pull request #409, ordinary paths only */
  var S = {
    project: 'nord', lane: 'api', owner: owner, ids: ids,
    ticket: 'NRD-144', ticketNo: 144, tracker: 'Linear', title: 'Retry webhook delivery with backoff',
    pr: '#409', prNo: 409,
    date: date, dateLong: '2 December 2026',
    commits: '3 commits', head: '7f3c2a1',
    cost: 'USD 1.84', tokens: '412k tokens', runtime: '11m 40s', runtimeWhat: 'agent run time',
    checks: { scan: 'secret scan passed', push: 'push check passed', host: '14 required checks passed' },
    protectedTry: 'core/ledger/'
  };
  /* what the short duration in the cost times: the wall clock of the agent phases whose model use makes the cost,
     not the 49 minutes from the ticket at 13:20 to the merge at 14:09 */
  S.runtimeLine = S.runtime + ' of ' + S.runtimeWhat;
  /* the work floor's second stage: the prepare phase clones with the token; the dev identity then writes with none */
  S.stageAgent = 'The prepare phase clones with a token for this one repository, at most an hour. Then ' + ids.dev + ' writes the change in a container that holds no repository token. ' + S.commits + ', head ' + S.head + '.';

  /* the timeline: time, who, ledger action (null where the step writes no event of its own), what happens */
  S.timeline = [
    ['13:20', ids.manager, 'dispatch', owner + ' delegates ' + S.ticket + ' to the manager. The ticket is checked.'],
    ['13:22', ids.manager, null, 'Reads the ticket, the spec and the code, and asks ' + owner + ' one question, with options.'],
    ['13:24', owner, 'answer', 'Picks an option in the tracker session.'],
    ['13:26', ids.manager, 'dispatch', 'Writes the task for ' + ids.dev + '.'],
    ['13:27', ids.dev, 'clone', 'Prepare: clones with a token for this one repository, for at most an hour.'],
    ['13:41', ids.dev, 'commit', 'Agent: writes the change in a container with no repository token. ' + S.commits + ', head ' + S.head + '.'],
    ['13:41', 'sveit', null, 'Scan: no network, outside the agent. No injected value in the diff.'],
    ['13:43', ids.dev, 'pr_opened', 'Finish: build and tests rerun, the push check passes, the branch is pushed with a fresh token and draft pull request ' + S.pr + ' opens.'],
    ['13:44', ids.dev, 'pr_ready', 'The pull request is ready.'],
    ['13:50', ids.qa, 'review_posted', 'A verification pass the manager asked for. Findings: none.'],
    ['13:58', ids.manager, 'approval', 'Reviews with the files around the diff open. Approves on ordinary paths, as one of two.'],
    ['14:06', owner, 'approval', "A person's approval, the one the ruleset Sveit sets on the code host requires."],
    ['14:09', owner, 'merge', 'Merges on the code host. The merge closes the record.']
  ];
  /* the specimen's own time of a ledger event, for a replayed row of this ticket */
  S.when = function (who, act) {
    for (var i = S.timeline.length - 1; i >= 0; i--) {
      var e = S.timeline[i];
      if (e[1] === who && e[2] === act) return date + ' ' + e[0] + ' UTC';
    }
    return null;
  };

  /* the record as it stands at the merge: only what today's record holds */
  S.record = [
    { key: 'ticket', label: 'Ticket', a: S.ticket, b: S.tracker, c: '' },
    { key: 'requester', label: 'Requester', a: 'in the pilot release', b: 'today the record names the ticket, ' + S.ticket, c: '', pilot: true },
    { key: 'identity', label: 'Identity', a: ids.dev, b: 'owner ' + owner, c: '' },
    { key: 'commits', label: 'Commits', a: S.commits, b: S.head, c: '' },
    { key: 'checks', label: 'Checks', a: S.checks.scan, b: S.checks.push, c: S.checks.host },
    { key: 'agentApproval', label: 'Agent approval', a: ids.manager, b: date + ' 13:58 UTC', c: 'an agent, one of two' },
    { key: 'personApproval', label: 'Human approval', a: owner, b: date + ' 14:06 UTC', c: "a person, as Sveit's ruleset requires" },
    { key: 'merge', label: 'Merged by', a: owner, b: date + ' 14:09 UTC', c: '' },
    { key: 'cost', label: 'Cost', a: S.cost, b: S.tokens, c: S.runtimeLine }
  ];

  /* the hero ticker and the controls ledger start from these rows: seconds before the replay's start, who, action,
     ticket, detail, ticker tone, and the detail rows of a refusal. NRD-144 comes in the specimen's order. */
  S.seed = [
    [233, owner, 'merge', 'NRD-143', '#408', 't-green'],
    [188, ids.manager, 'dispatch', 'NRD-146', 'delegated by ' + owner, ''],
    [142, ids.dev, 'policy_block', 'NRD-141', 'push check · deploy/api.yaml', 't-oxide', [['Refused by', 'push check', 'before the push'], ['Reason', 'protected path', 'the push was refused']]],
    [97, ids.dev, 'commit', S.ticket, S.head, ''],
    [61, ids.qa, 'review_posted', S.ticket, 'verification · no findings', 't-green'],
    [38, ids.manager, 'approval', S.ticket, S.pr + ' · one of two', 't-green']
  ];
  /* the person's approval of NRD-144 comes first in the replay, before its merge */
  S.firstApproval = [owner, 'approval', S.ticket, S.pr + ' · a person', 't-green'];

  /* the replay clock: seconds from the start of the replay, shown as +m:ss */
  var start = Date.now();
  var lead = 240;
  S.replay = {
    now: function () { return Math.round((Date.now() - start) / 1000); },
    fmt: function (sec) {
      var t = Math.max(0, Math.round(sec + lead));
      var h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, s = t % 60;
      var p = function (v) { return (v < 10 ? '0' : '') + v; };
      return '+' + (h ? h + ':' + p(m) : m) + ':' + p(s);
    }
  };

  return S;
})();
