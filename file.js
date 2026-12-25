    // تحميل أفضل نتيجة محفوظة
    function loadBestScore() {
      try {
        const saved = Number(localStorage.getItem("star-hunter-best"));
        state.bestScore = Number.isFinite(saved) ? Math.max(0, saved) : 0;
      } catch (error) {
        state.bestScore = 0;
      }

      bestElement.textContent = String(state.bestScore);
    }

    function saveBestScore() {
      try {
        localStorage.setItem("star-hunter-best", String(state.bestScore));
      } catch (error) {
        // اللعبة تستمر حتى لو التخزين غير متاح.
      }
    }

    function updateHUD() {
      scoreElement.textContent = String(state.score);
      bestElement.textContent = String(state.bestScore);
      livesElement.textContent =
        "❤️".repeat(Math.max(0, state.lives)) +
        "🖤".repeat(Math.max(0, GAME.startLives - state.lives));
    }

    // ألوان خلفية ثابتة حتى لا تومض النجوم بكل إطار
    const backgroundStars = [];
    let randomSeed = 7319;

    function seededRandom() {
      randomSeed = (randomSeed * 16807) % 2147483647;
      return (randomSeed - 1) / 2147483646;
    }

    for (let i = 0; i < 90; i++) {
      backgroundStars.push({
        x: seededRandom() * GAME.width,
        y: seededRandom() * GAME.height,
        radius: 0.5 + seededRandom() * 1.5,
        alpha: 0.25 + seededRandom() * 0.65
      });
    }

    function drawBackground() {
      const gradient = ctx.createLinearGradient(0, 0, 0, GAME.height);
      gradient.addColorStop(0, "#111a38");
      gradient.addColorStop(1, "#090f20");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, GAME.width, GAME.height);

      for (const star of backgroundStars) {
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = "#d9e4ff";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      // وهج خفيف خلف المركبة
      const glow = ctx.createRadialGradient(
        GAME.width / 2, GAME.height - 80, 10,
        GAME.width / 2, GAME.height - 80, 210
      );
      glow.addColorStop(0, "rgba(54, 96, 180, 0.18)");
      glow.addColorStop(1, "rgba(54, 96, 180, 0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, GAME.height - 270, GAME.width, 270);
    }

    function drawShip() {
      const p = state.player;
      const x = p.x;
      const y = p.y;
      const halfW = p.width / 2;
      const top = y - p.height / 2;

      // لهب المحرك
      if (state.running) {
        const flameHeight = 12 + Math.random() * 10;

        ctx.fillStyle = "#ff9d45";
        ctx.beginPath();
        ctx.moveTo(x - 11, top + p.height - 7);
        ctx.lineTo(x, top + p.height + flameHeight);
        ctx.lineTo(x + 11, top + p.height - 7);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#fff06a";
        ctx.beginPath();
        ctx.moveTo(x - 5, top + p.height - 4);
        ctx.lineTo(x, top + p.height + flameHeight * 0.6);
        ctx.lineTo(x + 5, top + p.height - 4);
        ctx.closePath();
        ctx.fill();
      }

      // أجنحة المركبة
      ctx.fillStyle = "#526bff";
      ctx.beginPath();
      ctx.moveTo(x, top + 2);
      ctx.lineTo(x - halfW, top + p.height - 8);
      ctx.lineTo(x - 13, top + p.height - 17);
      ctx.lineTo(x + 13, top + p.height - 17);
      ctx.lineTo(x + halfW, top + p.height - 8);
      ctx.closePath();
      ctx.fill();

      // جسم المركبة
      const bodyGradient = ctx.createLinearGradient(
        x - 12, top, x + 12, top + p.height
      );
      bodyGradient.addColorStop(0, "#ddfff8");
      bodyGradient.addColorStop(0.45, "#5ee6c4");
      bodyGradient.addColorStop(1, "#24a88f");

      ctx.fillStyle = bodyGradient;
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x + 14, top + p.height - 7);
      ctx.lineTo(x, top + p.height - 1);
      ctx.lineTo(x - 14, top + p.height - 7);
      ctx.closePath();
      ctx.fill();

      // نافذة المركبة
      ctx.fillStyle = "#18264d";
      ctx.beginPath();
      ctx.ellipse(x, top + 25, 6, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    function drawCollectible(item) {
      ctx.save();
      ctx.translate(item.x, item.y);
      ctx.rotate(item.rotation || 0);

      ctx.fillStyle = "#ffd95a";
      ctx.strokeStyle = "#fff2a6";
      ctx.lineWidth = 2;

      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const radius = i % 2 === 0 ? item.radius : item.radius * 0.45;
        const angle = -Math.PI / 2 + i * Math.PI / 5;
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;

        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function drawRock(item) {
      ctx.save();
      ctx.translate(item.x, item.y);
      ctx.rotate(item.rotation || 0);

      ctx.fillStyle = "#e45c75";
      ctx.strokeStyle = "#ff9aaa";
      ctx.lineWidth = 2;

      ctx.beginPath();
      for (let i = 0; i < 9; i++) {
        const angle = (i / 9) * Math.PI * 2;
        const unevenRadius = item.radius * (0.78 + ((i * 17) % 5) / 20);
        const px = Math.cos(angle) * unevenRadius;
        const py = Math.sin(angle) * unevenRadius;

        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "rgba(90, 20, 45, 0.35)";
      ctx.beginPath();
      ctx.arc(-item.radius * 0.2, -item.radius * 0.15, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    // ربط أزرار اللمس: يستمر التحرك ما دام الزر مضغوطًا
    function bindHoldButton(button, direction) {
      button.addEventListener("pointerdown", event => {
        event.preventDefault();
        state.keys[direction] = true;

        if (button.setPointerCapture) {
          button.setPointerCapture(event.pointerId);
        }
      });

      const release = event => {
        if (event) event.preventDefault();
        state.keys[direction] = false;
      };

      button.addEventListener("pointerup", release);
      button.addEventListener("pointercancel", release);
      button.addEventListener("lostpointercapture", release);
    }

    bindHoldButton(leftButton, "left");
    bindHoldButton(rightButton, "right");

    document.addEventListener("keydown", event => {
      const key = event.key.toLowerCase();

      if (key === "arrowleft" || key === "a") {
        event.preventDefault();
        state.keys.left = true;
      }

      if (key === "arrowright" || key === "d") {
        event.preventDefault();
        state.keys.right = true;
      }
    });

    document.addEventListener("keyup", event => {
      const key = event.key.toLowerCase();

      if (key === "arrowleft" || key === "a") state.keys.left = false;
      if (key === "arrowright" || key === "d") state.keys.right = false;
    });

    window.addEventListener("blur", () => {
      state.keys.left = false;
      state.keys.right = false;
    });

    canvas.addEventListener("contextmenu", event => event.preventDefault());

    loadBestScore();
    updateHUD();
