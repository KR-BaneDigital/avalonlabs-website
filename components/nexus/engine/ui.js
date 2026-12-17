// Generic practice website, front desk and patient communication illustrations for the live marketing site.
import { h, $, $$ } from './util.js';

const BLADE = (a, c, d) => `<path d="${d}" fill="${c}" transform="rotate(${a} 50 50)"/>`;
export const B_THIN = 'M50 4.5c4.1 0 7.4 3.3 7.4 7.4 0 .9-.2 1.9-.5 2.7L51.9 38.4a2 2 0 0 1-3.800 0L43.1 14.6c-.3-.8-.5-1.800-.5-2.7 0-4.1 3.300-7.4 7.400-7.400z';
export const B_BOLD = 'M50 3c5.5 0 10 4.5 10 10 0 1.2-.2 2.4-.6 3.5L52.6 37.5a2.700 2.700 0 0 1-5.200 0L40.6 16.5c-.4-1.100-.6-2.300-.6-3.500 0-5.500 4.500-10 10-10z';
// the Avalon Nexus mark: four blades of light converging on a core
export const mark = (c = '#fff', cls = '', bold = false) => `<svg class="${cls}" viewBox="0 0 100 100" fill="none">${[45, 135, 225, 315].map(a => BLADE(a, c, bold ? B_BOLD : B_THIN)).join('')}<circle cx="50" cy="50" r="${bold ? 8 : 6.8}" fill="${c}"/></svg>`;
// the wordmark: the mark is the X in NEXUS
export const wordmark = (c = '#fff') => `<span class="wm" style="color:${c}"><span class="wa">AVALON</span><span class="wn wn1">NE</span>${mark(c, 'wx', true)}<span class="wn">US</span></span>`;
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
  const el = h(`<div class="pn pt"><div class="pt-side"><div class="pt-brand">${mark('#fff','',true)}NEXUS</div>${nav}<div class="pt-sd">WORKFLOW OVERVIEW</div></div>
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
