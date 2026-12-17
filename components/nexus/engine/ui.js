// Avalon Nexus light engine: the sample practice website, the front desk portal and the patient phone panels.
// Plain JavaScript on purpose. It is the same code that renders the Avalon Nexus films, so the
// homepage and the films stay frame-for-frame alike. See README.md in this folder before editing.
import { h, $, $$ } from './util.js';

const BLADE = (a, c, d) => `<path d="${d}" fill="${c}" transform="rotate(${a} 50 50)"/>`;
export const B_THIN = 'M50 4.5c4.1 0 7.4 3.3 7.4 7.4 0 .9-.2 1.9-.5 2.7L51.9 38.4a2 2 0 0 1-3.800 0L43.1 14.6c-.3-.8-.5-1.800-.5-2.7 0-4.1 3.300-7.4 7.400-7.400z';
export const B_BOLD = 'M50 3c5.5 0 10 4.5 10 10 0 1.2-.2 2.4-.6 3.5L52.6 37.5a2.700 2.700 0 0 1-5.200 0L40.6 16.5c-.4-1.100-.6-2.300-.6-3.500 0-5.500 4.500-10 10-10z';
// the Avalon Nexus mark: four blades of light converging on a core
export const mark = (c = '#fff', cls = '', bold = false) => `<svg class="${cls}" viewBox="0 0 100 100" fill="none">${[45, 135, 225, 315].map(a => BLADE(a, c, bold ? B_BOLD : B_THIN)).join('')}<circle cx="50" cy="50" r="${bold ? 8 : 6.8}" fill="${c}"/></svg>`;
// the wordmark: the mark is the X in NEXUS
export const wordmark = (c = '#fff') => `<span class="wm" style="color:${c}"><span class="wa">AVALON</span><span class="wn wn1">NE</span>${mark(c, 'wx', true)}<span class="wn">US</span></span>`;
const CUR = `<svg class="cur" data-k="cur" viewBox="0 0 26 30"><path d="M3 2v22l6-5.2 4 9 4-1.8-4-8.8h8z" fill="#fff" stroke="#0B1020" stroke-width="1.6" stroke-linejoin="round"/></svg><div class="clk" data-k="clk"></div>`;
const CHK = c => `<svg viewBox="0 0 12 12" fill="none"><path d="M2.5 6.4 5 8.8l4.6-5.4" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const OV = `<div class="rim" data-k="rim"></div><div class="lt" data-k="lt"></div>`;
const ovset = (r, el, q) => { r.rim.style.opacity = q.ro || 0; r.rim.style.setProperty('--ra', (q.ra || 0) + 'deg'); el.style.setProperty('--glow', q.glow || 0); };
const put = (el, k, v) => { if (el['_' + k] !== v) { el['_' + k] = v; el[k] = v; } };
const refs = el => { const r = {}; $$(el, '[data-k]').forEach(e => r[e.dataset.k] = e); return r; };
const off = (el, root) => { let x = 0, y = 0, e = el; while (e && e !== root) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return [x + el.offsetWidth / 2, y + el.offsetHeight / 2]; };
function cursor(r, q) {
  r.cur.style.transform = `translate(${q.cx}px,${q.cy}px) scale(${1 - .12 * (q.dn || 0)})`; r.cur.style.opacity = q.cv;
  const p = q.rp || 0; r.clk.style.transform = `translate(${q.rx || 0}px,${q.ry || 0}px) scale(${.3 + p * 1.2})`; r.clk.style.opacity = p > 0 && p < 1 ? (1 - p) * .9 : 0;
}

export function buildSite() {
  const days = [['Mon', 14], ['Tue', 15], ['Wed', 16], ['Thu', 17], ['Fri', 18]].map((d, i) => `<div class="wg-day${i === 3 ? ' on' : ''}">${d[0]}<b>${d[1]}</b></div>`).join('');
  const slots = ['9:00 AM', '10:30 AM', '1:15 PM', '2:30 PM', '4:00 PM', '4:45 PM'].map((s, i) => `<div class="wg-slot"${i === 3 ? ' data-k="slot"' : ''}>${s}</div>`).join('');
  const el = h(`<div class="pn br"><div class="br-bar"><div class="br-nav"><span>&#8249;</span><span>&#8250;</span></div><div class="br-url"><i></i>coloniafamilyhealth.example</div><div class="br-tag">Built in Avalon Nexus</div></div>
<div class="st" data-k="st"><div class="st-nav"><div class="st-logo"><b></b>Colonia Family Health</div><span>Services</span><span>Providers</span><span>Insurance</span><span>Contact</span><div class="st-cta">Book a visit</div></div>
<div class="st-hero"><div class="st-eye">FAMILY MEDICINE &#183; COLONIA</div><div class="st-h1">Care that knows <em>your name.</em></div><div class="st-p">Same-week visits, online booking and a team that follows up after every appointment.</div>
<div class="st-btns"><div class="st-b1">Book a visit</div><div class="st-b2">Meet the team</div></div>
<div class="st-facts"><div><b>Mon to Sat</b>Open hours</div><div><b>New patients</b>Welcome</div><div><b>Online</b>Booking and forms</div></div></div>
<div class="wg" data-k="wg"><div class="wg-tag">CUSTOM WIDGET</div><div class="wg-h">Book a visit</div><div class="wg-s">Pick a time. The office confirms it.</div>
<div class="wg-seg"><span class="on">New patient</span><span>Follow-up</span></div><div class="wg-l">DAY</div><div class="wg-days">${days}</div>
<div class="wg-l">TIME</div><div class="wg-slots">${slots}</div>
<div class="wg-btn" data-k="btn"><div class="a">Request appointment</div><div class="b" data-k="btnb">${CHK('#fff').replace('<svg', '<svg width="15" height="15"')} Request sent</div></div>
<div class="wg-note">Sample data &#183; Illustrative workflow</div></div>${CUR}</div>${OV}</div>`);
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
  const rows = [['JT', 'James T.', 'Follow-up &#183; Fri 10:30 AM &#183; phone', 'wait', 'AWAITING STAFF'], ['AL', 'Ana L.', 'Annual physical &#183; Mon 9:00 AM &#183; website widget', 'ok', 'CONFIRMED'], ['SK', 'Sam K.', 'New patient visit &#183; Tue 1:15 PM &#183; website widget', 'ok', 'CONFIRMED'], ['PD', 'Priya D.', 'Lab review &#183; Wed 4:00 PM &#183; portal', 'ok', 'CONFIRMED'], ['RM', 'Rob M.', 'Follow-up &#183; Wed 4:45 PM &#183; phone', 'ok', 'CONFIRMED']]
    .map(x => `<div class="rq-r"><div class="rq-a">${x[0]}</div><div><div class="rq-n">${x[1]}</div><div class="rq-m">${x[2]}</div></div><div class="rq-x"><div class="chip ${x[3]}">${x[4]}</div></div></div>`).join('');
  const nav = [['Today', 1], ['Requests', 0, 'bdg'], ['Schedule'], ['Website'], ['Widgets'], ['Intake'], ['Follow-up'], ['Analytics']].map(n => `<div class="pt-it${n[1] ? ' on' : ''}"><i></i>${n[0]}${n[2] ? '<em data-k="bdg">1</em>' : ''}</div>`).join('');
  const sp = [40, 55, 35, 70, 52, 64].map(v => `<i style="height:${v}%"></i>`).join('');
  const el = h(`<div class="pn pt"><div class="pt-side"><div class="pt-brand">${mark('#fff', '', true)}NEXUS</div>${nav}<div class="pt-sd">SAMPLE DATA</div></div>
<div class="pt-main" data-k="main"><div class="pt-head"><div class="pt-h">Today</div><div class="pt-d">THU &#183; COLONIA FAMILY HEALTH</div><div class="pt-av">Dana K. &#183; Front desk<b>DK</b></div></div>
<div class="pt-grid"><div class="cd rqc"><div class="cd-t">Requests<span>STAFF CONFIRM EVERY REQUEST</span></div><div class="rq">
<div class="rq-r rq-new" data-k="new"><div class="rq-a">MR</div><div><div class="rq-n">Maya R.</div><div class="rq-m">New patient visit &#183; Thu 2:30 PM &#183; website widget</div></div><div class="rq-x"><div class="chip new" data-k="cnew">NEW</div><div class="btn-c" data-k="cbtn">Confirm</div><div class="chip ok" data-k="cok">CONFIRMED</div></div></div>${rows}</div><div class="rq-f"><span>NEWEST FIRST</span><b>View all requests</b></div></div>
<div class="col"><div class="cd"><div class="cd-t">Schedule<span>THU</span></div><div class="tl">
<div class="tl-r">9:00<div class="tl-b v">Ana L. &#183; Annual physical</div></div><div class="tl-r">10:30<div class="tl-b v">James T. &#183; Follow-up</div></div><div class="tl-r">1:15<div class="tl-b e">Open</div></div>
<div class="tl-r">2:30<div class="tl-b e" data-k="slotb">Open</div></div><div class="tl-r">4:00<div class="tl-b v">Priya D. &#183; Lab review</div></div></div></div>
<div class="kp"><div class="cd"><div class="cd-t">Intake forms</div><div class="kp-n">8<small>of 11 done</small></div><div class="bar"><i style="width:73%"></i></div></div>
<div class="cd"><div class="cd-t">Requests</div><div class="kp-n"><span data-k="cnt">12</span><small>this week</small></div><div class="spk">${sp}<i class="h" data-k="spk" style="height:60%"></i></div></div></div>
<div class="cd wsc"><div class="cd-t">Website and widgets<span>BUILT HERE</span></div><div class="ws"><div class="ws-r"><i></i>coloniafamilyhealth.example<em class="chip ok">LIVE</em></div><div class="ws-r"><i></i>Booking widget<em class="chip ok">ON</em></div><div class="ws-r"><i></i>Intake forms<em class="chip ok">ON</em></div></div></div></div></div>${CUR}</div>${OV}</div>`);
  const r = refs(el); let A = null;
  return {
    el, w: 940, h: 600,
    lt: r.lt,
    measure() { r.new.style.height = '62px'; r.cok.style.display = 'none'; const rw = off(r.new, el); A = { cbtn: off(r.cbtn, r.main), L: { cbtn: off(r.cbtn, el), row: [rw[0] - 90, rw[1]], rowc: rw, cnt: off(r.cnt, el), slotb: off(r.slotb, el) } }; return A; },
    set(q) {
      cursor(r, q); const row = q.row || 0, c = q.conf || 0;
      r.new.style.height = 62 * row + 'px'; r.new.style.opacity = row; r.new.style.borderTopWidth = row > .01 ? '1px' : '0';
      r.cnew.style.display = r.cbtn.style.display = c < .5 ? '' : 'none'; r.cok.style.display = c >= .5 ? '' : 'none';
      r.cbtn.style.transform = `scale(${1 - .06 * (q.dn || 0)})`; r.cbtn.style.setProperty('--chg', q.chg || 0);
      r.new.style.setProperty('--sw', q.sw == null ? -1 : q.sw); r.new.style.setProperty('--hot', q.hot || 0);
      r.cnt.style.transform = `scale(${1 + .4 * (q.pop || 0)})`; r.cnt.style.color = (q.pop || 0) > .02 ? `rgb(${Math.round(245 - 184 * q.pop)},${Math.round(248 + 7 * q.pop)},${Math.round(255 - 63 * q.pop)})` : '';
      r.slotb.style.setProperty('--fl', q.sfl || 0);
      put(r.slotb, 'className', 'tl-b ' + (c >= .5 ? 'm' : 'e')); put(r.slotb, 'innerHTML', c >= .5 ? 'Maya R. &#183; New patient' : row > .5 ? 'Requested &#183; awaiting staff' : 'Open');
      put(r.cnt, 'textContent', row > .5 ? 13 : 12); r.spk.style.height = (60 + 22 * row) + '%'; put(r.bdg, 'textContent', (row > .5 && c < .5) ? 2 : 1);
      ovset(r, el, q);
    }
  };
}

export function buildPhone() {
  const step = (k, t, m) => `<div class="stp"><div class="stp-d"><i data-k="${k}d">${CHK('#fff')}</i></div><div><div class="stp-t">${t}</div><div class="stp-m" data-k="${k}m">${m}</div></div></div>`;
  const el = h(`<div class="pn ph"><div class="ph-s"><div class="ph-isl"></div><div class="ph-sb"><span>9:41</span><span><u></u></span></div>
<div class="ph-hd"><b></b>Colonia Family Health</div><div class="ph-k">YOUR VISIT</div><div class="ph-big">Thu &#183; 2:30 PM</div><div class="ph-sub">New patient visit</div>
<div class="ph-card">${step('s1', 'Requested', 'Sent from the website')}${step('s2', 'Confirmed by the office', 'Waiting for the front desk')}${step('s3', 'Reminder set', '24 hours before your visit')}</div>
<div class="ph-btn">Start intake forms &#183; 2 min</div><div class="ph-btn2">Add to calendar</div>
<div class="ph-tab"><span class="on"><i></i>Visits</span><span><i></i>Messages</span><span><i></i>Forms</span></div>
<div class="ph-nt" data-k="nt"><b></b><div><div class="ph-nt-t">Colonia Family Health</div><div class="ph-nt-m">Your visit is confirmed for Thu, 2:30 PM.</div></div></div></div>${OV}</div>`);
  const r = refs(el);
  return {
    el, w: 320, h: 660, lt: r.lt, measure() { return { L: { nt: off(r.nt, el), s2: off(r.s2d, el), s3: off(r.s3d, el) } }; },
    set(q) {
      const nt = q.nt || 0; r.nt.style.transform = `translateY(${-130 * (1 - nt)}px)`; r.nt.style.opacity = nt > 0 ? 1 : 0; r.nt.style.setProperty('--fl', q.nfl || 0);
      const s2 = q.s2 || 0, s3 = q.s3 || 0;
      r.s2d.style.transform = `scale(${s2 * (1 + .35 * (q.p2 || 0))})`; r.s3d.style.transform = `scale(${s3 * (1 + .35 * (q.p3 || 0))})`;
      put(r.s2m, 'textContent', s2 > .5 ? 'Dana at the front desk confirmed' : 'Waiting for the front desk');
      r.s3m.style.opacity = .45 + .55 * s3; r.s2m.style.color = s2 > .5 ? 'var(--s-em)' : '';
      ovset(r, el, q);
    }
  };
}
