(function () {
  "use strict";

  if (document.getElementById("bbq-extra-tools")) return;

  var style = document.createElement("style");
  style.textContent = [
    "#bbq-extra-tools { position: fixed; z-index: 2147483647; top: 12px; right: 12px; width: min(290px, calc(100vw - 24px)); text-align: left; font: 700 14px/1.35 Asap, Arial, sans-serif; color: #18386f; }",
    "#bbq-extra-tools button { font: inherit; color: inherit; cursor: pointer; }",
    "#bbq-extra-toggle { display: block; margin-left: auto; padding: 8px 13px; border: 3px solid #17366d; border-radius: 19px; background: #fff1c9; box-shadow: 0 3px 0 #c43a45; }",
    "#bbq-extra-toggle:hover, #bbq-extra-tools button:focus-visible { outline: 3px solid #f0a52d; outline-offset: 2px; }",
    "#bbq-extra-card { margin-top: 8px; padding: 14px; border: 4px solid #17366d; border-radius: 18px; background: #fff6df; box-shadow: 0 6px 0 rgba(19, 47, 99, .25); }",
    "#bbq-extra-card[hidden] { display: none !important; }",
    ".bbq-extra-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; color: #bd1e3a; letter-spacing: .06em; }",
    ".bbq-extra-close { width: 29px; height: 29px; border: 2px solid #17366d; border-radius: 50%; background: #fff; }",
    ".bbq-extra-weather, .bbq-extra-start { width: 100%; padding: 9px 11px; border: 3px solid #17366d; border-radius: 13px; background: #fff; }",
    ".bbq-extra-weather[aria-pressed=true] { background: #d7efff; }",
    ".bbq-extra-title { margin: 13px 0 2px; font-size: 18px; color: #bd1e3a; }",
    ".bbq-extra-copy, .bbq-extra-best, .bbq-extra-status { margin: 4px 0 9px; font-size: 13px; }",
    ".bbq-extra-meter { height: 13px; margin: 8px 0 5px; overflow: hidden; border: 2px solid #17366d; border-radius: 9px; background: #fff; }",
    ".bbq-extra-fill { width: 0; height: 100%; background: repeating-linear-gradient(135deg,#d32943 0 8px,#f36c68 8px 16px); transition: width .2s ease; }",
    ".bbq-extra-numbers { display: flex; justify-content: space-between; font-size: 13px; }",
    ".bbq-extra-start { margin-top: 9px; border-color: #a91d36; background: #d52b43; color: #fff !important; box-shadow: 0 3px 0 #8f172c; }",
    ".bbq-extra-best { margin-bottom: 0; color: #42618f; }",
    "#bbq-rain-layer { display: none; position: fixed; z-index: 2147483645; inset: 0; overflow: hidden; pointer-events: none; }",
    "#bbq-rain-layer.is-active { display: block; }",
    "#bbq-rain-layer::before { content: \"\"; position: absolute; top: -20px; left: 22%; width: 108px; height: 35px; border-radius: 30px; background: rgba(255,255,255,.68); box-shadow: 20px 2px 0 -5px rgba(255,255,255,.68), 40px 0 0 -9px rgba(255,255,255,.68); }",
    "#bbq-rain-layer::after { content: \"\"; position: absolute; top: -26px; left: calc(22% + 17px); width: 47px; height: 47px; border-radius: 50%; background: rgba(255,255,255,.72); }",
    ".bbq-raindrop { position: absolute; top: -35px; width: 3px; height: 16px; border-radius: 4px; background: rgba(208,239,255,.82); box-shadow: 0 0 3px rgba(255,255,255,.7); animation: bbq-drizzle 1.05s linear infinite; }",
    "@keyframes bbq-drizzle { to { transform: translate3d(-34px, 115vh, 0); } }",
    ".bbq-burst { position: fixed; z-index: 2147483646; pointer-events: none; font-size: 25px; animation: bbq-pop 1.3s ease-out forwards; }",
    "@keyframes bbq-pop { from { opacity: 1; transform: translateY(10px) scale(.6) rotate(0); } to { opacity: 0; transform: translateY(-120px) scale(1.3) rotate(160deg); } }",
    "@media (max-width: 520px) { #bbq-extra-tools { top: 7px; right: 7px; font-size: 12px; } #bbq-extra-toggle { padding: 7px 10px; } #bbq-extra-card { padding: 11px; } }",
    "@media (prefers-reduced-motion: reduce) { .bbq-raindrop { animation-duration: 2.2s; } .bbq-extra-fill { transition: none; } .bbq-burst { animation-duration: .4s; } }"
  ].join("\n");
  document.head.appendChild(style);

  var tools = document.createElement("div");
  tools.id = "bbq-extra-tools";
  tools.innerHTML = '<button id="bbq-extra-toggle" type="button" aria-expanded="false">⭐ More fun</button>' +
    '<section id="bbq-extra-card" aria-label="Extra innings" hidden>' +
      '<div class="bbq-extra-head"><span>EXTRA INNINGS</span><button class="bbq-extra-close" type="button" aria-label="Close extras">×</button></div>' +
      '<button class="bbq-extra-weather" type="button" aria-pressed="false">☀️ Sunny day</button>' +
      '<h2 class="bbq-extra-title">Picnic Rush</h2>' +
      '<p class="bbq-extra-copy">Swing 10 times before the 30-second timer runs out!</p>' +
      '<div class="bbq-extra-meter" role="progressbar" aria-label="Swings" aria-valuemin="0" aria-valuemax="10" aria-valuenow="0"><div class="bbq-extra-fill"></div></div>' +
      '<div class="bbq-extra-numbers"><span class="bbq-extra-count">0 / 10 swings</span><span class="bbq-extra-time">0:30</span></div>' +
      '<button class="bbq-extra-start" type="button">Start challenge</button>' +
      '<p class="bbq-extra-best">Personal best: 0 swings</p>' +
      '<p class="bbq-extra-status" role="status" aria-live="polite">Start after the game opens for the best round.</p>' +
    '</section>';
  document.body.appendChild(tools);

  var rain = document.createElement("div");
  rain.id = "bbq-rain-layer";
  rain.setAttribute("aria-hidden", "true");
  for (var i = 0; i < 38; i++) {
    var drop = document.createElement("i");
    drop.className = "bbq-raindrop";
    drop.style.left = (Math.random() * 104 - 2) + "vw";
    drop.style.animationDelay = (-Math.random() * 2.5) + "s";
    drop.style.opacity = (0.35 + Math.random() * 0.55).toFixed(2);
    rain.appendChild(drop);
  }
  document.body.appendChild(rain);

  var toggle = document.getElementById("bbq-extra-toggle");
  var card = document.getElementById("bbq-extra-card");
  var close = tools.querySelector(".bbq-extra-close");
  var weather = tools.querySelector(".bbq-extra-weather");
  var start = tools.querySelector(".bbq-extra-start");
  var countLabel = tools.querySelector(".bbq-extra-count");
  var timeLabel = tools.querySelector(".bbq-extra-time");
  var fill = tools.querySelector(".bbq-extra-fill");
  var meter = tools.querySelector(".bbq-extra-meter");
  var bestLabel = tools.querySelector(".bbq-extra-best");
  var status = tools.querySelector(".bbq-extra-status");
  var gameCanvas = document.getElementById("hpcanvas");
  var gameStarted = false;
  var challengeActive = false;
  var swings = 0;
  var seconds = 30;
  var timer = null;
  var storageKey = "bbq-picnic-rush-best-v1";
  var best = 0;

  try { best = Number(localStorage.getItem(storageKey)) || 0; } catch (ignore) {}
  bestLabel.textContent = "Personal best: " + best + " swings";

  toggle.addEventListener("click", function () {
    var open = card.hidden;
    card.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  });
  close.addEventListener("click", function () {
    card.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  });
  weather.addEventListener("click", function () {
    var raining = rain.classList.toggle("is-active");
    weather.setAttribute("aria-pressed", String(raining));
    weather.textContent = raining ? "☔ Rainy day" : "☀️ Sunny day";
  });

  function updateChallenge() {
    countLabel.textContent = swings + " / 10 swings";
    timeLabel.textContent = "0:" + (seconds < 10 ? "0" : "") + seconds;
    fill.style.width = Math.min(100, swings * 10) + "%";
    meter.setAttribute("aria-valuenow", String(Math.min(10, swings)));
  }

  function burst() {
    var symbols = ["★", "✦", "✿"];
    for (var j = 0; j < 22; j++) {
      var star = document.createElement("span");
      star.className = "bbq-burst";
      star.textContent = symbols[j % symbols.length];
      star.style.left = (8 + Math.random() * 84) + "vw";
      star.style.top = (35 + Math.random() * 35) + "vh";
      star.style.color = ["#d12640", "#f2a928", "#234b8a"][j % 3];
      star.style.animationDelay = (Math.random() * 0.25) + "s";
      document.body.appendChild(star);
      setTimeout(function (node) { return function () { node.remove(); }; }(star), 1800);
    }
  }

  function finishChallenge(won) {
    if (!challengeActive) return;
    challengeActive = false;
    clearInterval(timer);
    start.textContent = "Try again";
    if (won) {
      status.textContent = "Picnic MVP! You made it to 10 swings!";
      if (swings > best) {
        best = swings;
        bestLabel.textContent = "Personal best: " + best + " swings";
        try { localStorage.setItem(storageKey, String(best)); } catch (ignore) {}
      }
      burst();
    } else {
      status.textContent = "Round over! You got " + swings + " swings. Give it another go!";
    }
  }

  function registerSwing() {
    if (!gameStarted) {
      gameStarted = true;
      return;
    }
    if (!challengeActive) return;
    swings++;
    updateChallenge();
    if (swings >= 10) finishChallenge(true);
  }

  start.addEventListener("click", function () {
    clearInterval(timer);
    swings = 0;
    seconds = 30;
    challengeActive = true;
    start.textContent = "Restart challenge";
    status.textContent = "Ready, set, swing!";
    updateChallenge();
    timer = setInterval(function () {
      seconds--;
      updateChallenge();
      if (seconds <= 0) finishChallenge(swings >= 10);
    }, 1000);
  });

  if (gameCanvas) {
    gameCanvas.addEventListener("pointerdown", registerSwing, true);
  }
  window.addEventListener("keydown", function (event) {
    if ((event.code === "Space" || event.key === "Enter") && !event.repeat &&
        !(event.target && /^(BUTTON|INPUT|TEXTAREA)$/.test(event.target.tagName))) {
      registerSwing();
    }
  }, true);
})();