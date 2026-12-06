(function () {
  "use strict";

  const GAME_CHECKLIST_15 = [
    [1, "Game Loop", "Pergerakan & fisika memakai deltaTime ter-clamp (bukan frame-based / setInterval)."],
    [2, "Game Loop", "Otomatis Pause saat pindah tab, kehilangan fokus, atau aplikasi masuk background."],
    [3, "Kontrol Mobile", "Tombol sentuh virtual minimal 48x48px, touch-action: none, & hormati Safe Area."],
    [4, "Kontrol Desktop", "Dukung WASD + Arrow Keys, Esc/P Pause, & cegah Space/Panah scroll halaman."],
    [5, "Alur & Audio", "Siklus lengkap (Menu -> Main -> Pause -> Game Over -> Restart <= 2 klik) + Mute & Audio Unlock."],
    [6, "Performa", "Memakai Object Pooling & culling objek keluar layar untuk cegah memory leak."],
    [7, "Performa", "Asset preloading + Loading Progress Bar sebelum gameplay dimulai."],
    [8, "Performa", "devicePixelRatio dibatasi maks 2 di mobile, aset terkompresi, & 0 console.log di loop."],
    [9, "Save System", "Save lokal punya schemaVersion, try/catch, & fallback aman saat data korup."],
    [10, "Keamanan", "Skor online / leaderboard / ekonomi divalidasi di server (Server-Authoritative)."],
    [11, "Keamanan", "Tidak ada API Key atau rahasia hardcoded di dalam kode client game."],
    [12, "Aksesibilitas", "Elemen penting colorblind-safe (ikon/bentuk) & opsi kurangi screen shake."],
    [13, "QA Playtest", "Lulus negative playtest: spam input, pause-resume cepat, pindah tab, resize, & offline."],
    [14, "Rilis Platform", "Mobile: bundle ringan & handle Android Back Button; Desktop: adaptif rasio layar."],
    [15, "Operasional", "Error tracking (mis. Sentry) terpasang untuk memantau runtime crash produksi."]
  ];

  function clearEl(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function makeEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function setupCrispCanvas(canvas, logicalW, logicalH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = logicalW * dpr;
    canvas.height = logicalH * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  /* =========================================================
   * GAME DEMO 1: 60Hz vs 144Hz (FRAME-BASED vs DELTA-TIME)
   * ========================================================= */
  const gd1 = {
    btnRun: document.getElementById("btn-gd1-run"),
    btnReset: document.getElementById("btn-gd1-reset"),
    btn60: document.getElementById("btn-hz-60"),
    btn144: document.getElementById("btn-hz-144"),
    badHz: document.getElementById("gd1-bad-hz"),
    goodHz: document.getElementById("gd1-good-hz"),
    badSpeed: document.getElementById("gd1-bad-speed"),
    goodSpeed: document.getElementById("gd1-good-speed"),
    badStatus: document.getElementById("gd1-bad-status"),
    goodStatus: document.getElementById("gd1-good-status"),
    badCanvas: document.getElementById("gd1-bad-canvas"),
    goodCanvas: document.getElementById("gd1-good-canvas"),
    hz: 144,
    running: false,
    rafId: null,
    lastTime: 0,
    badX: 24,
    goodX: 24,
    finishX: 380,
    badFinished: false,
    goodFinished: false
  };

  const gd1BadCtx = setupCrispCanvas(gd1.badCanvas, 440, 110);
  const gd1GoodCtx = setupCrispCanvas(gd1.goodCanvas, 440, 110);

  function drawRaceTrack(ctx, runnerX, isBad, overshot) {
    ctx.clearRect(0, 0, 440, 110);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, 440, 110);

    // Track lane
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, 76);
    ctx.lineTo(420, 76);
    ctx.stroke();

    // Finish line
    ctx.strokeStyle = "#facc15";
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(gd1.finishX, 18);
    ctx.lineTo(gd1.finishX, 92);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "bold 11px sans-serif";
    ctx.fillText("START", 18, 22);
    ctx.fillStyle = "#facc15";
    ctx.fillText("FINIS", gd1.finishX - 14, 22);

    // Runner block
    ctx.fillStyle = overshot ? "#ef4444" : (isBad ? "#f97316" : "#22c55e");
    ctx.fillRect(runnerX, 42, 28, 28);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText(isBad ? "!" : "OK", runnerX + (isBad ? 12 : 5), 60);
  }

  function updateGd1Labels() {
    const label = "Simulasi: " + gd1.hz + " Hz";
    gd1.badHz.textContent = label;
    gd1.goodHz.textContent = label;

    gd1.btn60.classList.toggle("is-active", gd1.hz === 60);
    gd1.btn60.setAttribute("aria-pressed", String(gd1.hz === 60));
    gd1.btn144.classList.toggle("is-active", gd1.hz === 144);
    gd1.btn144.setAttribute("aria-pressed", String(gd1.hz === 144));

    if (gd1.hz === 144) {
      gd1.badSpeed.textContent = "Kecepatan: 2.4x kelewat cepat!";
      gd1.badSpeed.className = "hud-chip hud-chip-bad";
    } else {
      gd1.badSpeed.textContent = "Kecepatan: 1.0x (kebetulan normal)";
      gd1.badSpeed.className = "hud-chip";
    }
    gd1.goodSpeed.textContent = "Kecepatan: 1.0x Stabil";
  }

  function resetGd1() {
    if (gd1.rafId) {
      cancelAnimationFrame(gd1.rafId);
      gd1.rafId = null;
    }
    gd1.running = false;
    gd1.badX = 24;
    gd1.goodX = 24;
    gd1.badFinished = false;
    gd1.goodFinished = false;
    updateGd1Labels();

    gd1.badStatus.className = "alert-box alert-warn";
    gd1.badStatus.textContent = "Klik \"Mulai Balapan\" untuk melihat efeknya di " + gd1.hz + " Hz.";
    gd1.goodStatus.className = "alert-box alert-good";
    gd1.goodStatus.textContent = "Kecepatan selalu konsisten mau di HP 60Hz maupun monitor 144Hz.";

    drawRaceTrack(gd1BadCtx, gd1.badX, true, false);
    drawRaceTrack(gd1GoodCtx, gd1.goodX, false, false);
  }

  function stepGd1(timestamp) {
    if (!gd1.running) return;
    if (!gd1.lastTime) gd1.lastTime = timestamp;
    const rawDt = (timestamp - gd1.lastTime) / 1000;
    gd1.lastTime = timestamp;
    const dt = Math.min(rawDt, 0.05);

    const hzFactor = gd1.hz === 144 ? 2.4 : 1.0;

    // Bad side simulates frame-based movement affected by refresh rate
    if (!gd1.badFinished) {
      gd1.badX += 140 * dt * hzFactor;
      if (gd1.hz === 144 && gd1.badX >= 412) {
        gd1.badX = 412;
        gd1.badFinished = true;
        gd1.badStatus.className = "alert-box alert-bad";
        gd1.badStatus.textContent = "Kebablasan! Di 144Hz karakter melesat 2.4x lebih cepat dan tembus garis batas.";
      } else if (gd1.hz === 60 && gd1.badX >= gd1.finishX - 28) {
        gd1.badX = gd1.finishX - 28;
        gd1.badFinished = true;
        gd1.badStatus.className = "alert-box alert-warn";
        gd1.badStatus.textContent = "Sampai finis — tapi coba pindah ke 144 Hz, langsung rusak kecepatannya!";
      }
    }

    // Good side uses clamped deltaTime: identical speed regardless of Hz
    if (!gd1.goodFinished) {
      gd1.goodX += 140 * dt;
      if (gd1.goodX >= gd1.finishX - 28) {
        gd1.goodX = gd1.finishX - 28;
        gd1.goodFinished = true;
        gd1.goodStatus.className = "alert-box alert-good";
        gd1.goodStatus.textContent = "Tepat waktu! Di " + gd1.hz + "Hz kecepatan tetap akurat berkat deltaTime.";
      }
    }

    drawRaceTrack(gd1BadCtx, gd1.badX, true, gd1.hz === 144 && gd1.badX > gd1.finishX);
    drawRaceTrack(gd1GoodCtx, gd1.goodX, false, false);

    if (gd1.badFinished && gd1.goodFinished) {
      gd1.running = false;
      gd1.rafId = null;
      return;
    }

    gd1.rafId = requestAnimationFrame(stepGd1);
  }

  gd1.btn60.addEventListener("click", function () {
    gd1.hz = 60;
    resetGd1();
  });
  gd1.btn144.addEventListener("click", function () {
    gd1.hz = 144;
    resetGd1();
  });
  gd1.btnRun.addEventListener("click", function () {
    resetGd1();
    gd1.running = true;
    gd1.lastTime = 0;
    gd1.rafId = requestAnimationFrame(stepGd1);
  });
  gd1.btnReset.addEventListener("click", resetGd1);
  resetGd1();

  /* =========================================================
   * GAME DEMO 2: INTERACTIVE CONTROLS (MOBILE + DESKTOP)
   * ========================================================= */
  const gd2 = {
    badCanvas: document.getElementById("gd2-bad-canvas"),
    goodCanvas: document.getElementById("gd2-good-canvas"),
    scoreChip: document.getElementById("gd2-score-chip"),
    btnPause: document.getElementById("btn-gd2-pause"),
    btnMute: document.getElementById("btn-gd2-mute"),
    btnResume: document.getElementById("btn-gd2-resume"),
    pauseOverlay: document.getElementById("gd2-pause-overlay"),
    dpadBtns: Array.from(document.querySelectorAll(".dpad-btn[data-dir]")),
    playerX: 50,
    playerY: 76,
    coinX: 320,
    coinY: 90,
    score: 0,
    paused: false,
    muted: false,
    activeDir: { up: false, down: false, left: false, right: false },
    keys: {},
    audioCtx: null,
    lastTs: 0
  };

  const gd2BadCtx = setupCrispCanvas(gd2.badCanvas, 440, 180);
  const gd2GoodCtx = setupCrispCanvas(gd2.goodCanvas, 440, 180);

  function playPickupSound() {
    if (gd2.muted) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      if (!gd2.audioCtx) gd2.audioCtx = new AudioCtx();
      if (gd2.audioCtx.state === "suspended") gd2.audioCtx.resume();
      const osc = gd2.audioCtx.createOscillator();
      const gain = gd2.audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, gd2.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.06, gd2.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, gd2.audioCtx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(gd2.audioCtx.destination);
      osc.start();
      osc.stop(gd2.audioCtx.currentTime + 0.12);
    } catch (_) {
      // Safe fallback if browser blocks Web Audio
    }
  }

  function drawGd2Bad() {
    gd2BadCtx.clearRect(0, 0, 440, 180);
    gd2BadCtx.fillStyle = "#1e293b";
    gd2BadCtx.fillRect(0, 0, 440, 180);
    gd2BadCtx.fillStyle = "#94a3b8";
    gd2BadCtx.fillRect(42, 74, 28, 28);
    gd2BadCtx.fillStyle = "#cbd5e1";
    gd2BadCtx.font = "13px sans-serif";
    gd2BadCtx.fillText("Cuma respon tombol Panah (kosong di HP)", 84, 92);
  }

  function drawGd2Good() {
    gd2GoodCtx.clearRect(0, 0, 440, 180);
    gd2GoodCtx.fillStyle = "#0f172a";
    gd2GoodCtx.fillRect(0, 0, 440, 180);

    // Coin (diamond + circle for colorblind-safe shape)
    gd2GoodCtx.fillStyle = "#facc15";
    gd2GoodCtx.beginPath();
    gd2GoodCtx.arc(gd2.coinX, gd2.coinY, 11, 0, Math.PI * 2);
    gd2GoodCtx.fill();
    gd2GoodCtx.fillStyle = "#0f172a";
    gd2GoodCtx.font = "bold 11px sans-serif";
    gd2GoodCtx.fillText("$", gd2.coinX - 3, gd2.coinY + 4);

    // Player ship/box
    gd2GoodCtx.fillStyle = "#38bdf8";
    gd2GoodCtx.fillRect(gd2.playerX, gd2.playerY, 28, 28);
    gd2GoodCtx.strokeStyle = "#ffffff";
    gd2GoodCtx.lineWidth = 2;
    gd2GoodCtx.strokeRect(gd2.playerX, gd2.playerY, 28, 28);
  }

  function respawnCoin() {
    gd2.coinX = 60 + Math.floor(Math.random() * 320);
    gd2.coinY = 30 + Math.floor(Math.random() * 120);
  }

  function stepGd2(ts) {
    if (!gd2.lastTs) gd2.lastTs = ts;
    const dt = Math.min((ts - gd2.lastTs) / 1000, 0.05);
    gd2.lastTs = ts;

    if (!gd2.paused) {
      let vx = 0;
      let vy = 0;
      if (gd2.activeDir.left || gd2.keys.ArrowLeft || gd2.keys.KeyA) vx -= 1;
      if (gd2.activeDir.right || gd2.keys.ArrowRight || gd2.keys.KeyD) vx += 1;
      if (gd2.activeDir.up || gd2.keys.ArrowUp || gd2.keys.KeyW) vy -= 1;
      if (gd2.activeDir.down || gd2.keys.ArrowDown || gd2.keys.KeyS) vy += 1;

      if (vx !== 0 && vy !== 0) {
        vx *= 0.7071;
        vy *= 0.7071;
      }

      const speed = 190;
      gd2.playerX = Math.max(8, Math.min(404, gd2.playerX + vx * speed * dt));
      gd2.playerY = Math.max(8, Math.min(144, gd2.playerY + vy * speed * dt));

      const dx = (gd2.playerX + 14) - gd2.coinX;
      const dy = (gd2.playerY + 14) - gd2.coinY;
      if (Math.hypot(dx, dy) < 25) {
        gd2.score += 1;
        gd2.scoreChip.textContent = "Koin: " + gd2.score;
        playPickupSound();
        respawnCoin();
      }
    }

    drawGd2Good();
    requestAnimationFrame(stepGd2);
  }

  function setPausedGd2(nextPaused) {
    gd2.paused = nextPaused;
    gd2.pauseOverlay.hidden = !nextPaused;
    gd2.btnPause.setAttribute("aria-pressed", String(nextPaused));
    gd2.btnPause.textContent = nextPaused ? "▶ Lanjut" : "⏸ Pause";
  }

  gd2.btnPause.addEventListener("click", function () { setPausedGd2(!gd2.paused); });
  gd2.btnResume.addEventListener("click", function () { setPausedGd2(false); });
  gd2.btnMute.addEventListener("click", function () {
    gd2.muted = !gd2.muted;
    gd2.btnMute.setAttribute("aria-pressed", String(gd2.muted));
    gd2.btnMute.textContent = gd2.muted ? "🔇 Suara Off" : "🔊 Suara On";
  });

  gd2.dpadBtns.forEach(function (btn) {
    const dir = btn.dataset.dir;
    function press(e) {
      e.preventDefault();
      gd2.activeDir[dir] = true;
    }
    function release() {
      gd2.activeDir[dir] = false;
    }
    btn.addEventListener("pointerdown", press);
    btn.addEventListener("pointerup", release);
    btn.addEventListener("pointercancel", release);
    btn.addEventListener("pointerleave", release);
    btn.addEventListener("click", function () {
      // Accessibility fallback for single click / keyboard activation
      const step = 22;
      if (!gd2.paused) {
        if (dir === "up") gd2.playerY = Math.max(8, gd2.playerY - step);
        if (dir === "down") gd2.playerY = Math.min(144, gd2.playerY + step);
        if (dir === "left") gd2.playerX = Math.max(8, gd2.playerX - step);
        if (dir === "right") gd2.playerX = Math.min(404, gd2.playerX + step);
      }
    });
  });

  window.addEventListener("keydown", function (e) {
    const gameCodes = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD", "Space"];
    if (document.activeElement === gd2.goodCanvas && gameCodes.indexOf(e.code) !== -1) {
      e.preventDefault();
    }
    gd2.keys[e.code] = true;
  });

  window.addEventListener("keyup", function (e) {
    gd2.keys[e.code] = false;
  });

  drawGd2Bad();
  requestAnimationFrame(stepGd2);

  /* =========================================================
   * GAME DEMO 3: MEMORY LEAK vs OBJECT POOLING
   * ========================================================= */
  const gd3 = {
    btnFire: document.getElementById("btn-gd3-fire"),
    btnReset: document.getElementById("btn-gd3-reset"),
    badCount: document.getElementById("gd3-bad-count"),
    badFps: document.getElementById("gd3-bad-fps"),
    badStatus: document.getElementById("gd3-bad-status"),
    goodCount: document.getElementById("gd3-good-count"),
    goodFps: document.getElementById("gd3-good-fps"),
    goodStatus: document.getElementById("gd3-good-status"),
    badCanvas: document.getElementById("gd3-bad-canvas"),
    goodCanvas: document.getElementById("gd3-good-canvas"),
    badBullets: [],
    goodPool: Array.from({ length: 24 }, function () { return { active: false, x: 0, y: 0, vx: 0, vy: 0 }; }),
    badRenderTick: 0,
    lastTs: 0
  };

  const gd3BadCtx = setupCrispCanvas(gd3.badCanvas, 440, 150);
  const gd3GoodCtx = setupCrispCanvas(gd3.goodCanvas, 440, 150);

  function spawnBurst() {
    for (let i = 0; i < 150; i += 1) {
      gd3.badBullets.push({
        x: 24,
        y: 25 + (i % 10) * 10,
        vx: 150 + (i % 5) * 35
      });
    }

    let spawned = 0;
    for (let j = 0; j < gd3.goodPool.length && spawned < 24; j += 1) {
      if (!gd3.goodPool[j].active) {
        gd3.goodPool[j].active = true;
        gd3.goodPool[j].x = 24 + (spawned % 4) * 18;
        gd3.goodPool[j].y = 22 + (spawned % 6) * 18;
        gd3.goodPool[j].vx = 240;
        spawned += 1;
      }
    }

    gd3.badStatus.className = "alert-box alert-bad";
    gd3.badStatus.textContent = "Bocor! " + gd3.badBullets.length + " objek terus dihitung meski sudah keluar layar (FPS anjlok).";
    gd3.goodStatus.className = "alert-box alert-good";
    gd3.goodStatus.textContent = "Pool mendaur ulang peluru — jumlah objek tetap <= 24 & FPS mulus!";
  }

  function resetGd3() {
    gd3.badBullets = [];
    gd3.goodPool.forEach(function (b) { b.active = false; });
    gd3.badCount.textContent = "Objek Aktif: 0";
    gd3.badFps.textContent = "FPS: 60";
    gd3.badFps.className = "hud-chip";
    gd3.badStatus.className = "alert-box alert-warn";
    gd3.badStatus.textContent = "Klik \"Tembak 150 Peluru\" untuk melihat penumpukan memori.";

    gd3.goodCount.textContent = "Pool Stabil: 0 / 24";
    gd3.goodFps.textContent = "FPS: 60 (Mulus)";
    gd3.goodStatus.className = "alert-box alert-good";
    gd3.goodStatus.textContent = "Peluru di luar layar otomatis didaur ulang — memori rata & HP tidak panas.";
  }

  function stepGd3(ts) {
    if (!gd3.lastTs) gd3.lastTs = ts;
    const dt = Math.min((ts - gd3.lastTs) / 1000, 0.05);
    gd3.lastTs = ts;

    // Bad: moves all bullets including off-screen forever & throttles draw when > 100
    gd3.badBullets.forEach(function (b) {
      b.x += b.vx * dt;
    });
    const isLagging = gd3.badBullets.length > 100;
    gd3.badRenderTick += 1;
    if (!isLagging || gd3.badRenderTick % 4 === 0) {
      gd3BadCtx.clearRect(0, 0, 440, 150);
      gd3BadCtx.fillStyle = "#0f172a";
      gd3BadCtx.fillRect(0, 0, 440, 150);
      gd3BadCtx.fillStyle = "#f97316";
      gd3.badBullets.forEach(function (b) {
        if (b.x <= 445) gd3BadCtx.fillRect(b.x, b.y, 10, 4);
      });
    }
    gd3.badCount.textContent = "Objek Aktif: " + gd3.badBullets.length + (isLagging ? " (Bocor!)" : "");
    gd3.badFps.textContent = isLagging ? "FPS: 18 (Patah-patah!)" : "FPS: 60";
    gd3.badFps.className = isLagging ? "hud-chip hud-chip-bad" : "hud-chip";

    // Good: fixed object pool, culls when offscreen
    let activePoolCount = 0;
    gd3GoodCtx.clearRect(0, 0, 440, 150);
    gd3GoodCtx.fillStyle = "#0f172a";
    gd3GoodCtx.fillRect(0, 0, 440, 150);
    gd3GoodCtx.fillStyle = "#4ade80";
    gd3.goodPool.forEach(function (b) {
      if (!b.active) return;
      b.x += b.vx * dt;
      if (b.x > 440) {
        b.active = false;
      } else {
        activePoolCount += 1;
        gd3GoodCtx.fillRect(b.x, b.y, 12, 4);
      }
    });
    gd3.goodCount.textContent = "Pool Stabil: " + activePoolCount + " / 24";

    requestAnimationFrame(stepGd3);
  }

  gd3.btnFire.addEventListener("click", spawnBurst);
  gd3.btnReset.addEventListener("click", resetGd3);
  resetGd3();
  requestAnimationFrame(stepGd3);

  /* =========================================================
   * GAME DEMO 4: AUTO-PAUSE & CORRUPT SAVE RECOVERY
   * ========================================================= */
  const gd4 = {
    btnTab: document.getElementById("btn-gd4-tab"),
    btnSave: document.getElementById("btn-gd4-save"),
    btnReset: document.getElementById("btn-gd4-reset"),
    badStage: document.getElementById("gd4-bad-stage"),
    goodStage: document.getElementById("gd4-good-stage"),
    state: "playing" // "playing" | "tab" | "save" | "restored"
  };

  function renderGd4() {
    clearEl(gd4.badStage);
    clearEl(gd4.goodStage);

    if (gd4.state === "playing" || gd4.state === "restored") {
      const badCard = makeEl("div", "empty-card");
      badCard.appendChild(makeEl("h3", "", "Status: Sedang Bermain (Skor: 450)"));
      badCard.appendChild(makeEl("p", "", "Game berjalan tanpa listener pindah tab & tanpa backup save."));
      gd4.badStage.appendChild(badCard);

      if (gd4.state === "restored") {
        gd4.goodStage.appendChild(
          makeEl("div", "alert-box alert-good", "Game dilanjutkan / dimulai ulang dengan aman (Skor: 450).")
        );
      }
      const goodCard = makeEl("div", "empty-card");
      goodCard.appendChild(makeEl("h3", "", "Status: Aktif & Terlindungi (Skor: 450)"));
      goodCard.appendChild(makeEl("p", "", "Auto-Pause aktif saat pindah tab & save data memakai schemaVersion."));
      gd4.goodStage.appendChild(goodCard);
      return;
    }

    if (gd4.state === "tab") {
      gd4.badStage.appendChild(
        makeEl("div", "alert-box alert-bad", "GAME OVER! Musuh menabrak saat kamu buka WhatsApp / pindah tab.")
      );
      gd4.badStage.appendChild(makeEl("p", "mini-sub", "Skor 450 hilang sia-sia karena game tetap berjalan di background."));

      gd4.goodStage.appendChild(
        makeEl("div", "alert-box alert-warn", "Game Dijeda Otomatis saat kamu pindah tab atau menerima telepon.")
      );
      const pauseBox = makeEl("div", "empty-card");
      pauseBox.appendChild(makeEl("h3", "", "Skor Kamu Aman (450)"));
      pauseBox.appendChild(makeEl("p", "", "Siap main lagi tepat dari posisi terakhir?"));
      const resumeBtn = makeEl("button", "btn btn-primary", "Lanjutkan Main");
      resumeBtn.type = "button";
      resumeBtn.addEventListener("click", function () {
        gd4.state = "restored";
        renderGd4();
      });
      pauseBox.appendChild(resumeBtn);
      gd4.goodStage.appendChild(pauseBox);
      return;
    }

    // Corrupt Save Data
    const crash = makeEl(
      "pre",
      "raw-crash",
      "Uncaught SyntaxError: Unexpected token '}' in JSON at position 14\n    at JSON.parse (<anonymous>)\n    at loadSaveData (save.js:9:22)\n    [LAYAR HITAM — GAME TIDAK BISA DIBUKA]"
    );
    gd4.badStage.appendChild(crash);

    gd4.goodStage.appendChild(
      makeEl("div", "alert-box alert-warn", "Data save lama terdeteksi rusak — dipulihkan aman ke profil default tanpa crash!")
    );
    const recoverBox = makeEl("div", "empty-card");
    recoverBox.appendChild(makeEl("h3", "", "Game Tetap Siap Dimainkan"));
    recoverBox.appendChild(makeEl("p", "", "Sistem try/catch + schemaVersion mencegah layar hitam permanen."));
    const restartBtn = makeEl("button", "btn btn-primary", "Main Lagi (1 Klik)");
    restartBtn.type = "button";
    restartBtn.addEventListener("click", function () {
      gd4.state = "restored";
      renderGd4();
    });
    recoverBox.appendChild(restartBtn);
    gd4.goodStage.appendChild(recoverBox);
  }

  gd4.btnTab.addEventListener("click", function () {
    gd4.state = "tab";
    renderGd4();
  });
  gd4.btnSave.addEventListener("click", function () {
    gd4.state = "save";
    renderGd4();
  });
  gd4.btnReset.addEventListener("click", function () {
    gd4.state = "playing";
    renderGd4();
  });
  renderGd4();

  /* =========================================================
   * DEVELOPER CHECKLIST & COPY COMMAND
   * ========================================================= */
  const devBody = document.getElementById("dev-game-checklist-tbody");
  GAME_CHECKLIST_15.forEach(function (row) {
    const tr = document.createElement("tr");
    tr.appendChild(makeEl("td", "", String(row[0])));
    tr.appendChild(makeEl("td", "", row[1]));
    tr.appendChild(makeEl("td", "", row[2]));
    tr.appendChild(makeEl("td", "", "Gagal"));
    tr.appendChild(makeEl("td", "", "Lolos"));
    devBody.appendChild(tr);
  });

  const copyBtn = document.getElementById("btn-copy-cmd");
  const installCmd = document.getElementById("install-cmd");
  copyBtn.addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(installCmd.textContent).then(function () {
        copyBtn.textContent = "Tersalin!";
        setTimeout(function () {
          copyBtn.textContent = "Salin Perintah";
        }, 2000);
      });
    }
  });
})();
