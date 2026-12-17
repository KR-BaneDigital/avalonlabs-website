// Generic practice website, front desk and patient communication illustrations for the live marketing site.
import { h, $, $$ } from './util.js';

// the Avalon Nexus symbol (Soft Spectrum): four rounded spokes meeting at a centre dot, lavender on the left,
// mint on the right, aqua at the inner tips. The colour moves through it with the ss-* keyframes in app/globals.css.
// Pass a colour instead of 'ss' for a one-colour symbol.
let ssN = 0;
export const mark = (c = 'ss', cls = '') => {
  if (c !== 'ss') return `<svg class="${cls}" viewBox="0 0 100 100" fill="none"><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="${c}" transform="rotate(315 50 50)"/><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="${c}" transform="rotate(225 50 50)"/><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="${c}" transform="rotate(45 50 50)"/><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="${c}" transform="rotate(135 50 50)"/><circle cx="50" cy="50" r="7.5" fill="${c}"/></svg>`;
  const id = 'ssm' + (++ssN);
  return `<svg class="${cls}" viewBox="0 0 100 100" fill="none"><defs><linearGradient id="${id}-L" gradientUnits="userSpaceOnUse" x1="50" y1="3.04" x2="50" y2="40.14"><stop offset="0" stop-color="#B9ABE9" class="ss-l0"/><stop offset="0.18" stop-color="#9E93DF" class="ss-l1"/><stop offset="0.42" stop-color="#8AA2E5" class="ss-l2"/><stop offset="0.68" stop-color="#84BDEE" class="ss-l3"/><stop offset="1" stop-color="#88DAEF" class="ss-l4"/></linearGradient><linearGradient id="${id}-R" gradientUnits="userSpaceOnUse" x1="50" y1="3.04" x2="50" y2="40.14"><stop offset="0" stop-color="#BDF2E3" class="ss-r0"/><stop offset="0.18" stop-color="#B0ECDC" class="ss-r1"/><stop offset="0.42" stop-color="#93DDD9" class="ss-r2"/><stop offset="0.68" stop-color="#8DE0DE" class="ss-r3"/><stop offset="1" stop-color="#8AE2E0" class="ss-r4"/></linearGradient><linearGradient id="${id}-vL" gradientUnits="userSpaceOnUse" x1="39.67" y1="0" x2="60.33" y2="0"><stop offset="0" stop-color="#7B74D2" stop-opacity="0.2"/><stop offset="0.22" stop-color="#7B74D2" stop-opacity="0.5"/><stop offset="0.5" stop-color="#7B74D2" stop-opacity="0"/><stop offset="0.62" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.26"/></linearGradient><linearGradient id="${id}-vR" gradientUnits="userSpaceOnUse" x1="60.33" y1="0" x2="39.67" y2="0"><stop offset="0" stop-color="#6FC3CF" stop-opacity="0.2"/><stop offset="0.22" stop-color="#6FC3CF" stop-opacity="0.5"/><stop offset="0.5" stop-color="#6FC3CF" stop-opacity="0"/><stop offset="0.62" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.26"/></linearGradient><radialGradient id="${id}-cL" gradientUnits="userSpaceOnUse" cx="55.2" cy="6.97" r="15.5"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.4"/><stop offset=".5" stop-color="#FFFFFF" stop-opacity="0.15"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient><radialGradient id="${id}-cR" gradientUnits="userSpaceOnUse" cx="44.8" cy="6.97" r="15.5"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.3"/><stop offset=".5" stop-color="#FFFFFF" stop-opacity="0.11"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient><radialGradient id="${id}-d" gradientUnits="userSpaceOnUse" cx="48.6" cy="48.2" r="10"><stop offset="0" stop-color="#F3FFFB"/><stop offset="1" stop-color="#E3FBF4" class="ss-d"/></radialGradient></defs><g transform="rotate(315 50 50)"><g><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="url(#${id}-L)"/><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="url(#${id}-vL)"/><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="url(#${id}-cL)"/></g></g><g transform="rotate(225 50 50)"><g><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="url(#${id}-L)"/><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="url(#${id}-vL)"/><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="url(#${id}-cL)"/></g></g><g transform="rotate(45 50 50)"><g><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="url(#${id}-R)"/><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="url(#${id}-vR)"/><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="url(#${id}-cR)"/></g></g><g transform="rotate(135 50 50)"><g><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="url(#${id}-R)"/><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="url(#${id}-vR)"/><path d="M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z" fill="url(#${id}-cR)"/></g></g><circle cx="50" cy="50" r="7.5" fill="url(#${id}-d)"/></svg>`;
};
// the wordmark: the symbol is the X in NEXUS. The letters stay one colour, white or black.
export const wordmark = (c = '#fff', sym = 'ss') => `<span class="wm" style="color:${c}"><span class="wa">AVALON</span><span class="wn wn1">NE</span>${mark(sym, 'wx')}<span class="wn">US</span></span>`;
const CUR = `<svg class="cur" data-k="cur" viewBox="0 0 26 30"><path d="M3 2v22l6-5.2 4 9 4-1.8-4-8.8h8z" fill="#fff" stroke="#0B1020" stroke-width="1.6" stroke-linejoin="round"/></svg><div class="clk" data-k="clk"></div>`;
const OV = `<div class="rim" data-k="rim"></div><div class="lt" data-k="lt"></div>`;
const ovset = (r, el, q) => { r.rim.style.opacity = q.ro || 0; r.rim.style.setProperty('--ra', (q.ra || 0) + 'deg'); el.style.setProperty('--glow', q.glow || 0); };
const refs = el => { const r = {}; $$(el, '[data-k]').forEach(e => r[e.dataset.k] = e); return r; };
const off = (el, root) => { let x = 0, y = 0, e = el; while (e && e !== root) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return [x + el.offsetWidth / 2, y + el.offsetHeight / 2]; };
function cursor(r, q) {
  r.cur.style.transform = `translate(${q.cx}px,${q.cy}px) scale(${1 - .12 * (q.dn || 0)})`; r.cur.style.opacity = q.cv;
  const p = q.rp || 0; r.clk.style.transform = `translate(${q.rx || 0}px,${q.ry || 0}px) scale(${.3 + p * 1.2})`; r.clk.style.opacity = p > 0 && p < 1 ? (1 - p) * .9 : 0;
}

export function buildSite() {
  const el = h(`<div class="pn br"><div class="br-bar"><div class="br-nav"><span>&#8249;</span><span>&#8250;</span></div><div class="br-url"><i></i>Practice website</div><div class="br-tag">Powered by Avalon Nexus</div></div>
<div class="st" data-k="st"><div class="st-nav"><div class="st-logo"><b></b>Your practice</div><span>Services</span><span>Providers</span><span>Locations</span><span>Contact</span><div class="st-cta">Book a visit</div></div>
<div class="st-hero"><div class="st-eye">PRACTICE WEBSITE</div><div class="st-h1">Make finding care <em>feel simple.</em></div><div class="st-p">Bring your practice, your care team and your booking options together.</div>
<div class="st-btns"><div class="st-b1">Find a visit</div><div class="st-b2">Meet the team</div></div>
<div class="st-facts"><div><b>Providers</b>Care team</div><div><b>Locations</b>Practice offices</div><div><b>Booking</b>Online requests</div></div></div>
<div class="wg" data-k="wg"><div class="wg-tag">BOOKING WORKFLOW</div><div class="wg-h">Find a visit</div><div class="wg-s">Explore the steps in a booking request.</div>
<div class="flow-list"><div class="flow-step"><i></i>Choose a location</div><div class="flow-step"><i></i>Find a provider</div><div class="flow-step wg-slot" data-k="slot"><i></i>Calendar availability</div></div>
<div class="wg-btn" data-k="btn"><div class="a">Request details</div><div class="b" data-k="btnb">Request details</div></div>
<div class="wg-note">Booking workflow illustration</div></div>${CUR}</div>${OV}</div>`);
  const r = refs(el); let A = null;
  return {
    el, w: 880, h: 580,
    lt: r.lt,
    measure() { A = { slot: off(r.slot, r.st), btn: off(r.btn, r.st), L: { slot: off(r.slot, el), btn: off(r.btn, el), wg: off(r.wg, el) } }; return A; },
    set(q) {
      cursor(r, q); r.slot.classList.toggle('on', !!q.sel);
      r.btnb.style.clipPath = `circle(${(q.sent || 0) * 130}% at 50% 50%)`; r.btnb.style.opacity = q.sent > 0 ? 1 : 0;
      r.btn.style.setProperty('--chg', q.chg || 0); r.btn.style.setProperty('--sw', q.sw == null ? -1 : q.sw); r.btn.style.transform = `scale(${1 - .035 * (q.dn2 || 0)})`;
      r.wg.style.setProperty('--halo', q.halo || 0); ovset(r, el, q);
    }
  };
}

export function buildPortal() {
  const workflow = [["Patient details", "Identity and contact information"], ["Calendar availability", "Provider and location"], ["Visit preferences", "Patient-supplied details"], ["Communication", "Contact preferences"]]
    .map(([title, description]) => `<div class="rq-r"><div class="rq-a">›</div><div><div class="rq-n">${title}</div><div class="rq-m">${description}</div></div></div>`).join('');
  const nav = ['Today','Requests','Schedule','Website','Widgets','Intake','Follow-up','Analytics'].map(n=>`<div class="pt-it${n==='Requests'?' on':''}"><i></i>${n}</div>`).join('');
  const el = h(`<div class="pn pt"><div class="pt-side"><div class="pt-brand">${mark()}NEXUS</div>${nav}<div class="pt-sd">WORKFLOW OVERVIEW</div></div>
<div class="pt-main" data-k="main"><div class="pt-head"><div class="pt-h">Front desk</div><div class="pt-d">PRACTICE WORKSPACE</div></div>
<div class="pt-grid"><div class="cd rqc"><div class="cd-t">Request review<span>WORKFLOW</span></div><div class="rq">
<div class="rq-r rq-new" data-k="new"><div class="rq-a">›</div><div><div class="rq-n">Booking request</div><div class="rq-m">From the practice website</div></div><div class="rq-x"><div class="btn-c" data-k="cbtn">Review</div></div></div>${workflow}</div><div class="rq-f"><span>REQUEST WORKFLOW</span><b>Front desk</b></div></div>
<div class="col"><div class="cd"><div class="cd-t">Calendar</div><div class="tl">
<div class="flow-line">Practice locations</div><div class="flow-line">Provider calendars</div><div class="flow-line tl-b e" data-k="slotb">Calendar availability</div></div></div>
<div class="kp"><div class="cd"><div class="cd-t">Intake</div><div class="flow-feature">Forms</div></div><div class="cd"><div class="cd-t">Workflow</div><div class="flow-feature" data-k="cnt">Review</div></div></div>
<div class="cd wsc"><div class="cd-t">Booking channels</div><div class="ws"><div class="ws-r"><i></i>Practice website</div><div class="ws-r"><i></i>Booking widget</div><div class="ws-r"><i></i>Patient phone</div></div></div></div></div>${CUR}</div>${OV}</div>`);
  const r = refs(el); let A = null;
  return {
    el, w: 940, h: 600,
    lt: r.lt,
    measure() { r.new.style.height = '62px'; const rw = off(r.new, el); A = { cbtn: off(r.cbtn, r.main), L: { cbtn: off(r.cbtn, el), row: [rw[0] - 90, rw[1]], rowc: rw, cnt: off(r.cnt, el), slotb: off(r.slotb, el) } }; return A; },
    set(q) {
      cursor(r, q); const row = q.row || 0, c = q.conf || 0;
      r.new.style.height = 62 * row + 'px'; r.new.style.opacity = row; r.new.style.borderTopWidth = row > .01 ? '1px' : '0';
      r.cbtn.style.transform = `scale(${1 - .06 * (q.dn || 0)})`; r.cbtn.style.setProperty('--chg', q.chg || 0);
      r.new.style.setProperty('--sw', q.sw == null ? -1 : q.sw); r.new.style.setProperty('--hot', q.hot || 0);
      r.cnt.style.transform = `scale(${1 + .4 * (q.pop || 0)})`; r.cnt.style.color = (q.pop || 0) > .02 ? `rgb(${Math.round(245 - 184 * q.pop)},${Math.round(248 + 7 * q.pop)},${Math.round(255 - 63 * q.pop)})` : '';
      r.slotb.style.setProperty('--fl', q.sfl || 0);
      r.slotb.classList.toggle('m', c >= .5);
      ovset(r, el, q);
    }
  };
}

export function buildPhone() {
  const step = (k,t,m) => `<div class="stp"><div class="stp-d"><i data-k="${k}d"></i></div><div><div class="stp-t">${t}</div><div class="stp-m" data-k="${k}m">${m}</div></div></div>`;
  const el = h(`<div class="pn ph"><div class="ph-s"><div class="ph-isl"></div><div class="ph-sb"><span></span><span><u></u></span></div>
<div class="ph-hd"><b></b>Your practice</div><div class="ph-k">PATIENT WORKFLOW</div><div class="ph-big">Visit guide</div><div class="ph-sub">Booking and follow-up</div>
<div class="ph-card">${step('s1','Request a visit','Booking preferences')}${step('s2','Office review','Practice communication')}${step('s3','Visit preparation','Intake and reminders')}</div>
<div class="ph-btn">Intake forms</div><div class="ph-btn2">Calendar</div>
<div class="ph-tab"><span class="on"><i></i>Visits</span><span><i></i>Messages</span><span><i></i>Forms</span></div>
<div class="ph-nt" data-k="nt"><b></b><div><div class="ph-nt-t">Practice messages</div><div class="ph-nt-m">Confirmation and reminder workflow</div></div></div></div>${OV}</div>`);
  const r = refs(el);
  return {
    el, w: 320, h: 660, lt: r.lt, measure() { return { L: { nt: off(r.nt, el), s2: off(r.s2d, el), s3: off(r.s3d, el) } }; },
    set(q) {
      const nt = q.nt || 0; r.nt.style.transform = `translateY(${-130 * (1 - nt)}px)`; r.nt.style.opacity = nt > 0 ? 1 : 0; r.nt.style.setProperty('--fl', q.nfl || 0);
      const s2 = q.s2 || 0, s3 = q.s3 || 0;
      r.s2d.style.transform = `scale(${s2 * (1 + .35 * (q.p2 || 0))})`; r.s3d.style.transform = `scale(${s3 * (1 + .35 * (q.p3 || 0))})`;
      r.s3m.style.opacity = .45 + .55 * s3; r.s2m.style.color = s2 > .5 ? 'var(--s-em)' : '';
      ovset(r, el, q);
    }
  };
}
