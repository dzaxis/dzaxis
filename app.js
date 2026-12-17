/* Untuk Nabila — kartu semangat, tombol badmood, dan game tangkap bintang */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
     1. Kata-kata semangat
     ========================================================= */

  var QUOTES = [
    'Hari ini belum selesai, jadi belum waktunya kamu nyerah.',
    'Badmood itu lewat. Kamu enggak.',
    'Capek boleh. Tapi jangan lupa minum air dan makan yang bener.',
    'Kamu nggak harus sempurna hari ini. Cukup jadi diri sendiri aja dulu.',
    'Aku bangga sama kamu, bahkan di hari-hari yang kamu anggap gagal.',
    'Masalahnya kelihatan gede karena kamu lagi terlalu dekat. Mundur sedikit, dia jauh lebih kecil.',
    'Nanti malam kamu bakal ketiduran juga. Jadi santai aja dulu untuk sekarang.',
    'Senyum kamu bukan buat aku, tapi buat diri kamu sendiri.',
    'Kalau lelah, istirahat. Itu bukan berarti kamu lemah.',
    'Satu hal kecil hari ini udah cukup. Kamu udah jalan, itu udah menang.',
    'Aku di sini. Kapan pun kamu mau cerita, nggak usah nunggu mood kamu bagus dulu.',
    'Dunia jadi lebih adem pas kamu ketawa. Jadi cari aja dulu hal receh yang lucu.',
    'Yang penting bukan besok jadi apa, tapi hari ini kamu udah usaha.',
    'Kamu dicintai lebih banyak dari yang kamu sadari.'
  ];

  /* =========================================================
     2. Tombol "aku lagi badmood"
     ========================================================= */

  var PEP_TALKS = [
    'Udah. Napas dulu, hitung sampai lima. Badmood-nya boleh ada, kamu tetap boleh.',
    'Hei. Kamu lagi dibolehkan buat nggak baik-baik aja. Tapi jangan sendirian, cerita ke aku.',
    'Besok belum tentu seburuk yang kamu pikirin. Hari ini aja dulu, satu langkah kecil.',
    'Kamu nggak wajib kuat terus. Hari ini boleh setengah jalan, besok lanjut lagi.',
    'Ingat: yang kamu lihat di kepala kamu itu versi paling buruknya, bukan kenyataannya.',
    'Oke, badmood-nya udah aku izinkan lima menit. Abis itu aku ajak hal lain.',
    'Kamu udah pernah lewatin hari yang lebih susah dari ini, dan kamu masih di sini.',
    'Sekarang: minum air, buka jendela, jalan lima menit. Nanti kita lihat lagi.',
    'Nggak apa-apa. Aku tetap di sini, nggak kemana-mana.',
    'Kamu itu bukan masalah yang harus diberesin hari ini. Kamu itu orang yang harus diistirahatkan.'
  ];

  var pepBtn = document.getElementById('pepBtn');
  var pepText = document.getElementById('pepText');
  var pepLast = -1;

  pepBtn.addEventListener('click', function () {
    var i = Math.floor(Math.random() * PEP_TALKS.length);
    if (i === pepLast) i = (i + 1) % PEP_TALKS.length;
    pepLast = i;
    pepText.textContent = PEP_TALKS[i];
    pepText.classList.remove('is-new');
    void pepText.offsetWidth;
    pepText.classList.add('is-new');
  });

  /* =========================================================
     3. Kartu semangat
     ========================================================= */

  var quoteCard = document.getElementById('quoteCard');
  var quoteText = document.getElementById('quoteText');
  var quoteMeta = document.getElementById('quoteMeta');
  var drawBtn = document.getElementById('drawBtn');
  var shuffleBtn = document.getElementById('shuffleBtn');
  var bag = [];

  function refill() {
    bag = QUOTES.slice();
    for (var i = bag.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = bag[i]; bag[i] = bag[j]; bag[j] = t;
    }
  }

  refill();

  function draw() {
    if (bag.length === 0) refill();
    var quote = bag.pop();
    quoteText.textContent = quote;
    quoteMeta.textContent = (QUOTES.length - bag.length) + ' / ' + QUOTES.length;
    if (!reduceMotion) {
      quoteCard.classList.remove('is-drawn');
      void quoteCard.offsetWidth;
      quoteCard.classList.add('is-drawn');
    }
  }

  drawBtn.addEventListener('click', draw);
  shuffleBtn.addEventListener('click', function () {
    refill();
    quoteText.textContent = 'Acak ulang. Tarik kartu lagi kalau udah siap.';
    quoteMeta.textContent = '0 / ' + QUOTES.length;
  });

  /* =========================================================
     4. Game: tangkap bintang
     ========================================================= */

  var arena = document.getElementById('arena');
  var basket = document.getElementById('basket');
  var overlay = document.getElementById('overlay');
  var overlayTitle = document.getElementById('overlayTitle');
  var overlayBody = document.getElementById('overlayBody');
  var startBtn = document.getElementById('startBtn');
  var scoreVal = document.getElementById('scoreVal');
  var timeVal = document.getElementById('timeVal');

  var DURATION = 30;
  var GROUND = 26;

  var running = false;
  var score = 0;
  var timeLeft = DURATION;
  var basketRatio = 0.5;
  var basketX = 0;
  var fallers = [];
  var spawnAcc = 0;
  var heartAcc = 0;
  var lastTime = 0;
  var rafId = null;

  var HEART_SVG = '<svg viewBox="0 0 32 30" aria-hidden="true"><path d="M16 28.5S1.5 19.4 1.5 10.2A7.2 7.2 0 0 1 16 5.6 7.2 7.2 0 0 1 30.5 10.2C30.5 19.4 16 28.5 16 28.5z"/></svg>';
  var STAR_SVG = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 5 L63 37 L97 37 L69 57 L79 92 L50 72 L21 92 L31 57 L3 37 L37 37 Z" fill="#FFC93C" stroke="#201A3A" stroke-width="7" stroke-linejoin="round"/></svg>';

  function arenaSize() {
    return arena.getBoundingClientRect();
  }

  function basketWidth() {
    return basket.offsetWidth;
  }

  function placeBasket() {
    var w = arenaSize().width;
    var bw = basketWidth();
    basketX = Math.max(6, Math.min(w - bw - 6, basketRatio * w - bw / 2));
    basket.style.transform = 'translate3d(' + basketX + 'px, 0, 0)';
  }

  function setRatio(r) {
    basketRatio = Math.max(0, Math.min(1, r));
    placeBasket();
  }

  arena.addEventListener('pointermove', function (e) {
    var rect = arenaSize();
    setRatio((e.clientX - rect.left) / rect.width);
  });

  arena.addEventListener('pointerdown', function (e) {
    var rect = arenaSize();
    setRatio((e.clientX - rect.left) / rect.width);
  });

  arena.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { setRatio(basketRatio - 0.07); e.preventDefault(); }
    if (e.key === 'ArrowRight') { setRatio(basketRatio + 0.07); e.preventDefault(); }
  });

  function spawn(type) {
    var rect = arenaSize();
    var size = type === 'heart' ? 36 : 34;
    if (window.innerWidth <= 560) size = type === 'heart' ? 30 : 28;

    var el = document.createElement('div');
    el.className = 'faller ' + (type === 'heart' ? 'faller--heart' : 'faller--star');
    el.innerHTML = type === 'heart' ? HEART_SVG : STAR_SVG;
    el.style.width = size + 'px';
    el.style.height = size + 'px';

    var x = 8 + Math.random() * Math.max(1, rect.width - size - 16);
    var speed = 105 + Math.random() * 55 + Math.min(score * 3, 110);

    var f = { el: el, x: x, y: -size, size: size, speed: speed, type: type, spin: Math.random() * 360 };
    fallers.push(f);
    arena.appendChild(el);
    drawFaller(f);
  }

  function drawFaller(f) {
    f.el.style.transform = 'translate3d(' + f.x + 'px,' + f.y + 'px,0) rotate(' + f.spin + 'deg)';
  }

  function removeFaller(index) {
    var f = fallers[index];
    if (f && f.el.parentNode) f.el.parentNode.removeChild(f.el);
    fallers.splice(index, 1);
  }

  function clearFaller() {
    while (fallers.length) removeFaller(0);
  }

  function endGame() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;

    var title, body;
    if (score < 6) {
      title = 'Gapapa, ini cuma latihan.';
      body = 'Skor kamu ' + score + '. Sama kayak hidup: nggak harus langsung jago. Yang penting kamu udah nyoba.';
    } else if (score < 18) {
      title = 'Lumayan jago!';
      body = 'Skor kamu ' + score + '. Kamu emang jago nangkep hal yang baik — pertahan itu ya.';
    } else {
      title = 'GILA, kamunya juara.';
      body = 'Skor kamu ' + score + '. Kayak kamu lagi nahan badmood: telat dikit, tetep kena.';
    }

    overlayTitle.textContent = title;
    overlayBody.textContent = body;
    startBtn.textContent = 'Main lagi';
    overlay.hidden = false;
    timeVal.textContent = '0';
  }

  function frame(t) {
    if (!running) return;
    var dt = Math.min((t - lastTime) / 1000, 0.05);
    lastTime = t;

    timeLeft -= dt;
    if (timeLeft <= 0) {
      timeVal.textContent = '0';
      endGame();
      return;
    }
    timeVal.textContent = Math.ceil(timeLeft);

    spawnAcc += dt;
    heartAcc += dt;
    if (spawnAcc >= 0.75) { spawnAcc = 0; spawn('star'); }
    if (heartAcc >= 7) { heartAcc = 0; spawn('heart'); }

    var rect = arenaSize();
    var groundTop = rect.height - GROUND;
    var bw = basketWidth();
    var basketLeft = basketX;
    var basketRight = basketLeft + bw;
    var basketTop = groundTop - basket.offsetHeight;

    for (var i = fallers.length - 1; i >= 0; i--) {
      var f = fallers[i];
      f.y += f.speed * dt;
      f.spin += dt * 40;
      drawFaller(f);

      var bottom = f.y + f.size;
      var centerX = f.x + f.size / 2;

      if (bottom >= basketTop && bottom <= groundTop && centerX >= basketLeft && centerX <= basketRight) {
        score += f.type === 'heart' ? 3 : 1;
        scoreVal.textContent = score;
        removeFaller(i);
        continue;
      }

      if (f.y + f.size >= groundTop) { removeFaller(i); continue; }
      if (f.y > rect.height) removeFaller(i);
    }

    rafId = requestAnimationFrame(frame);
  }

  function startGame() {
    clearFaller();
    score = 0;
    timeLeft = DURATION;
    spawnAcc = 0;
    heartAcc = 0;
    scoreVal.textContent = '0';
    timeVal.textContent = String(DURATION);
    overlay.hidden = true;
    running = true;
    lastTime = performance.now();
    arena.focus({ preventScroll: true });
    rafId = requestAnimationFrame(frame);
  }

  startBtn.addEventListener('click', startGame);

  window.addEventListener('resize', function () {
    placeBasket();
  });

  placeBasket();
})();
