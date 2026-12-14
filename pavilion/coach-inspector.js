import { hash32 } from './coach-timeline.js';

export const debugCoach = import.meta.env?.DEV === true && typeof location !== 'undefined' && new URLSearchParams(location.search).get('coach-debug') === '1';
const brief = text => typeof text === 'string' ? text.slice(0, 600) : undefined;
const hash = value => hash32(value).toString(16);
function raw(event) {
  if (!event) return;
  const { mechanism, status, lifecycle, beneficiary, move, reply, payoff, payoffSquare, priorMove,
    attacker, defender, targets, boundedReplies, material, links, continuation, source, contrast } = event;
  return { mechanism, status, lifecycle, beneficiary, move, reply, payoff, payoffSquare, priorMove,
    attacker, defender, targets, boundedReplies, material, source, contrast,
    links: links?.slice(0, 6), continuation: continuation?.slice(0, 16) };
}

// Whitelist chess data only. No headers, PGN, account, settings, URL or persistent identifiers.
export function coachTrace(plan, message, decision, reason) {
  const { consumer, origin, ply, voice, viewer, actor, grade, legal, branch } = plan;
  return { version: 1, context:plan.context, catalogue: decision?.catalogue, beneficiary: plan.beneficiary, consumer, origin, ply, voice, viewer, actor, grade, branch: hash(branch),
    root: hash(plan.root), episode: hash(plan.episode), legal, anchor: message.anchor, priorMove: plan.event?.priorMove,
    ranked: (plan.ranked ?? []).slice(0, 8).map(row => ({ score: row.score, evidence: raw(row.event) })),
    claims: plan.claims.slice(0, 12).map(({ route, fields, provenance, atoms, scope, source, step, tense, lifecycle, mechanism }) =>
      ({ route, fields, provenance, atoms, scope, source, step, tense, lifecycle, mechanism })),
    chosen: message.silent ? [] : message.components ?? [message, message.note, ...message.events ?? []].filter(Boolean)
      .map(({ id, scenario }, index) => ({ id, route: scenario, slot: index ? 'supplement' : 'legacy' })),
    fallback: reason ?? decision?.fallback, rejected: (decision?.rejected ?? plan.rejected).slice(0, 32),
    text: brief(message.text) };
}

export function inspectCoach(panel, trace) {
  if (!debugCoach || !trace) return;
  const details = document.createElement('details');
  details.className = 'coach-inspector';
  const summary = document.createElement('summary');
  summary.textContent = 'Coach Inspector · ' + trace.origin + ' · ply ' + trace.ply;
  const pre = document.createElement('pre');
  pre.tabIndex = 0;
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Export diagnostic JSON';
  button.onclick = () => {
    const link = document.createElement('a');
    link.download = 'coach-' + trace.root + '.json';
    link.href = URL.createObjectURL(new Blob([JSON.stringify(trace, null, 2)], { type: 'application/json' }));
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  details.ontoggle = () => { if (details.open) pre.textContent = JSON.stringify(trace, null, 2); };
  details.append(summary, button, pre);
  panel.append(details);
}
