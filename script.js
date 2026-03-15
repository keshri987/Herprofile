/* ============================================================
   script.js  —  Shivani Birthday Page
   Rules: var only · function(){} only · no arrow fns · no backticks
   ============================================================ */

/* ── CURSOR ── */
var cdot  = document.getElementById('cdot');
var cring = document.getElementById('cring');
var cmx = 0;
var cmy = 0;

document.addEventListener('mousemove', function(e) {
  cmx = e.clientX;
  cmy = e.clientY;
  cdot.style.left = cmx + 'px';
  cdot.style.top  = cmy + 'px';
});

function animCursor() {
  cring.style.left = cmx + 'px';
  cring.style.top  = cmy + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

/* ── FLOATING PETALS BACKGROUND ── */
var petalBg   = document.getElementById('petals-bg');
var petalEmoj = [
  '&#x1F338;','&#x1F33A;','&#x1F339;','&#x1F33C;',
  '&#x1F4AB;','&#x2728;', '&#x2B50;', '&#x1F496;','&#x1F4AE;'
];

for (var pi = 0; pi < 22; pi++) {
  (function(i) {
    var p = document.createElement('div');
    p.className = 'bg-petal';
    p.innerHTML = petalEmoj[i % petalEmoj.length];
    p.style.left              = (Math.random() * 100) + 'vw';
    p.style.fontSize          = (.65 + Math.random() * .95) + 'rem';
    p.style.animationDuration = (10  + Math.random() * 14)  + 's';
    p.style.animationDelay    = (-Math.random() * 20) + 's';
    petalBg.appendChild(p);
  })(pi);
}

/* ── CLICK SPARKLES (whole page) ── */
var sparkEmoj = [
  '&#x2728;','&#x1F496;','&#x1F338;',
  '&#x2B50;','&#x1F451;','&#x1F495;'
];

document.addEventListener('click', function(e) {
  if (e.target.closest('#openBtn')) return;
  for (var si = 0; si < 5; si++) {
    (function(i) {
      var s = document.createElement('div');
      s.className = 'sparkle-el';
      s.innerHTML = sparkEmoj[i % sparkEmoj.length];
      s.style.fontSize = '1.2rem';
      s.style.left = (e.clientX + (Math.random() - .5) * 70) + 'px';
      s.style.top  = (e.clientY + (Math.random() - .5) * 70) + 'px';
      document.body.appendChild(s);
      setTimeout(function() {
        if (s.parentNode) s.parentNode.removeChild(s);
      }, 900);
    })(si);
  }
});

/* ── FLOWER BOMB PARTICLES ── */
var flowerEmoj = [
  '&#x1F338;','&#x1F33A;','&#x1F339;','&#x1F33C;','&#x1F490;',
  '&#x1F337;','&#x1F33B;','&#x1F3F5;','&#x1F4AB;','&#x2728;',
  '&#x2B50;', '&#x1F496;','&#x1F495;','&#x1F381;','&#x1F38A;'
];

function spawnParticle(emoji, cx, cy, delay, scale) {
  var el = document.createElement('div');
  el.className = 'fbomb';
  el.innerHTML = emoji;
  el.style.fontSize = ((1.0 + Math.random() * 1.3) * scale) + 'rem';
  el.style.left = cx + 'px';
  el.style.top  = cy + 'px';

  var angle = Math.random() * Math.PI * 2;
  var dist  = 110 + Math.random() * 270;
  var fx    = Math.cos(angle) * dist;
  var fy    = Math.sin(angle) * dist - 55;
  var fx3   = Math.cos(angle) * dist * .34;
  var fy3   = Math.sin(angle) * dist * .34 - 22;
  var dur   = (.72 + Math.random() * .75) + 's';

  el.style.setProperty('--fx',  fx  + 'px');
  el.style.setProperty('--fy',  fy  + 'px');
  el.style.setProperty('--fx3', fx3 + 'px');
  el.style.setProperty('--fy3', fy3 + 'px');
  el.style.setProperty('--fd',  dur);
  el.style.animationDelay = delay + 'ms';

  document.body.appendChild(el);
  setTimeout(function() {
    if (el.parentNode) el.parentNode.removeChild(el);
  }, delay + 1700);
}

/* ── OPEN BUTTON — trigger flower rain & page transition ── */
document.getElementById('openBtn').addEventListener('click', function() {
  this.style.pointerEvents = 'none';

  var cx = window.innerWidth  / 2;
  var cy = window.innerHeight / 2;
  var i;

  /* Wave 1 — burst from center (48 particles) */
  for (i = 0; i < 48; i++) {
    spawnParticle(
      flowerEmoj[Math.floor(Math.random() * flowerEmoj.length)],
      cx, cy, i * 16, 1
    );
  }

  /* Wave 2 — second bloom (36 particles, 280ms delay) */
  setTimeout(function() {
    for (var j = 0; j < 36; j++) {
      spawnParticle(
        flowerEmoj[Math.floor(Math.random() * flowerEmoj.length)],
        cx, cy, j * 20, 1.25
      );
    }
  }, 280);

  /* Wave 3 — rain from top (28 particles, 520ms delay) */
  setTimeout(function() {
    for (var k = 0; k < 28; k++) {
      spawnParticle(
        flowerEmoj[Math.floor(Math.random() * flowerEmoj.length)],
        Math.random() * window.innerWidth,
        0,
        k * 30,
        0.95
      );
    }
  }, 520);

  /* Fade overlay in */
  setTimeout(function() {
    document.getElementById('overlay').classList.add('on');
  }, 1350);

  /* Switch to Section 2 */
  setTimeout(function() {
    document.getElementById('s1').style.display = 'none';
    document.getElementById('s2').classList.add('show');
    document.getElementById('overlay').classList.remove('on');
    window.scrollTo(0, 0);
    initReveal();
    startCountdown();
  }, 2050);
});

/* ── SCROLL REVEAL ── */
function initReveal() {
  var els = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    for (var ri = 0; ri < els.length; ri++) {
      els[ri].classList.add('visible');
    }
    return;
  }

  var obs = new IntersectionObserver(function(entries) {
    for (var ei = 0; ei < entries.length; ei++) {
      if (entries[ei].isIntersecting) {
        entries[ei].target.classList.add('visible');
      }
    }
  }, { threshold: 0.1 });

  for (var ri2 = 0; ri2 < els.length; ri2++) {
    obs.observe(els[ri2]);
  }
}

/* ── LIVE BIRTHDAY COUNTDOWN ── */
function startCountdown() {
  function tick() {
    var now  = new Date();
    var born = new Date(now.getFullYear(), 2, 16, 0, 0, 0); /* March = month 2 */
    var diff = now - born;
    if (diff < 0) diff = 0;

    var h = Math.floor(diff / 3600000);
    var m = Math.floor((diff % 3600000) / 60000);
    var s = Math.floor((diff % 60000)   / 1000);

    var box = document.getElementById('cdBoxes');
    box.innerHTML =
      '<div class="cbox"><span class="cnum">' + h + '</span><span class="clbl">Hours</span></div>' +
      '<div class="cbox"><span class="cnum">' + m + '</span><span class="clbl">Minutes</span></div>' +
      '<div class="cbox"><span class="cnum">' + s + '</span><span class="clbl">Seconds</span></div>';
  }
  tick();
  setInterval(tick, 1000);
}
