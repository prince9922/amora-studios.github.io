/* Festive effects are independent from the storefront and never receive pointer input. */
(() => {
  const snow = document.getElementById("holidaySnow");
  const button = document.getElementById("festiveMotionToggle");
  if (!snow || !button) return;
  const root = document.documentElement;
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const small = window.matchMedia("(max-width: 560px)");
  let stored = null;
  try { stored = sessionStorage.getItem("amora_festive_motion"); } catch (_) {}
  let paused = stored ? stored === "paused" : preference.matches;
  const sky = document.getElementById("santaSky");
  const sleigh = document.getElementById("flyingSanta");
  const gifts = document.getElementById("giftDropLayer");
  const palettes = [["#b72b40","#ffe0a1"], ["#17654c","#f4d28a"], ["#d6a350","#8e253a"]];
  let lastGiftX = null;
  function releaseGift() {
    if (paused || document.hidden || !sky || !sleigh || !gifts) return;
    const bounds = sky.getBoundingClientRect(), vehicle = sleigh.getBoundingClientRect();
    if (bounds.bottom < 0 || bounds.top > innerHeight) return;
    // The release point follows Santa's sack on the moving sleigh.
    const x = vehicle.left - bounds.left + vehicle.width * .13;
    const y = vehicle.top - bounds.top + vehicle.height * .46;
    if (x < 11 || x > bounds.width - 12 || y < 10 || y > bounds.height - 24) { lastGiftX = null; return; }
    if (lastGiftX !== null && Math.abs(lastGiftX-x) < 18) return;
    lastGiftX = x;
    const gift = document.createElementNS("http://www.w3.org/2000/svg","svg");
    gift.setAttribute("viewBox","0 0 40 40");
    gift.setAttribute("class","flying-gift");
    const [box,ribbon] = palettes[Math.floor(Math.random()*palettes.length)];
    gift.innerHTML = `<rect x="5" y="13" width="30" height="23" rx="2" fill="${box}" stroke="#583d31" stroke-width=".7"/><rect x="3" y="10" width="34" height="8" rx="2" fill="${box}" stroke="#583d31" stroke-width=".7"/><path d="M18 10h5v26h-5zM3 13h34v3H3z" fill="${ribbon}"/><path d="M20 10C1 8 10-6 20 10c11-16 20-2 0 0Z" stroke="${ribbon}" stroke-width="2.8" fill="none"/><circle cx="20" cy="10" r="2.5" fill="${ribbon}"/>`;
    gift.style.left = Math.round(x)+"px";
    gift.style.top = Math.round(y)+"px";
    gift.style.setProperty("--box-size", (small.matches?20:27)+"px");
    gift.style.setProperty("--drift", (-45-Math.random()*20)+"px");
    gift.style.setProperty("--fall-distance", Math.max(70,Math.min(240,bounds.height-y+30))+"px");
    gifts.append(gift);
    gift.addEventListener("animationend",()=>gift.remove(),{once:true});
    while(gifts.children.length>6) gifts.firstElementChild.remove();
  }
  setInterval(releaseGift, 760);
  function apply() {
    root.dataset.festiveMotion = paused ? "paused" : "playing";
    if(paused && gifts) gifts.replaceChildren();
    button.setAttribute("aria-label", paused ? "Play festive animations" : "Pause festive animations");
    button.title = paused ? "Play festive animations" : "Pause festive animations";
    button.setAttribute("aria-pressed", String(paused));
  }
  function populate() {
    snow.replaceChildren();
    const count = small.matches ? 27 : 48;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const flake = document.createElement("span");
      const crystal = i % 8 === 0;
      const duration = 8 + Math.random() * 11;
      flake.className = "snow-flake " + (crystal ? "crystal" : "dot");
      if (crystal) flake.textContent = "❄";
      flake.style.setProperty("--left", (2 + Math.random() * 96).toFixed(2) + "%");
      flake.style.setProperty("--size", (crystal ? 9 + Math.random() * 6 : 2 + Math.random() * 4).toFixed(1) + "px");
      flake.style.setProperty("--opacity", (.3 + Math.random() * .48).toFixed(2));
      flake.style.setProperty("--duration", duration.toFixed(2) + "s");
      flake.style.setProperty("--delay", (-Math.random() * duration).toFixed(2) + "s");
      flake.style.setProperty("--drift", (-45 + Math.random() * 90).toFixed(1) + "px");
      fragment.append(flake);
    }
    snow.append(fragment);
  }
  button.addEventListener("click", () => {
    paused = !paused;
    try { sessionStorage.setItem("amora_festive_motion", paused ? "paused" : "playing"); } catch (_) {}
    apply();
  });
  preference.addEventListener("change", e => { paused = e.matches; apply(); });
  small.addEventListener("change", populate);
  populate();
  apply();
})();
