/* Channel finder for the Live TV Channels Card. MIT License.
 *
 * Reads the channel names, codes and logos from your own YouTube TV guide and
 * writes the settings for the card. It runs only in this browser tab: nothing
 * is sent anywhere, and it does not read your account, password or cookies.
 *
 * How to use it: open https://tv.youtube.com/live, sign in, then run this file
 * in the browser console. The README has the steps. */
(async () => {
  // Built-in channels, by the name YouTube TV uses: [name on the card, code].
  const BUILT_IN = {
    "ESPN": ["ESPN", "Ss3IZh2dQ2Y"],
    "ESPN2": ["ESPN2", "-4oogRppJZU"],
    "ESPNU": ["ESPNU", "p0TOraK6Img"],
    "ESPNews": ["ESPNews", "hbYvuCKXj0Y"],
    "SEC Network": ["SEC Network", "iuDz6UdSjMo"],
    "ACC Network": ["ACC Network", "VasWEa--oME"],
    "BTN": ["Big Ten", "RtbXAh7Ll8E"],
    "FS1": ["FS1", "My8M2t67Dqw"],
    "FS2": ["FS2", "529aYXvUF_M"],
    "NFL Network": ["NFL Network", "kxXL6iseurc"],
    "NBA TV": ["NBA TV", "_KC2A5kGvLU"],
    "NBC Sports Network": ["NBCSN", "oHFh9vgZlXY"],
    "CBS Sports Network": ["CBS Sports", "fGRTFzKDNAc"],
    "Golf Channel": ["Golf Channel", "H4XVDtG277M"],
    "CNN": ["CNN", "AW9-z6zluec"],
    "FOX News": ["FOX News", "d0I6zx9zBg4"],
    "MS NOW": ["MS NOW", "VlWoYVR-sj0"],
    "FOX Business": ["FOX Business", "4EtVqCMzJok"],
    "HLN": ["HLN", "W47KnYV-tBI"],
    "BBC News": ["BBC News", "4H6ju8MjZTI"],
    "NewsNation": ["NewsNation", "sljK5vlTcRk"],
    "LiveNOW from FOX": ["LiveNOW", "mSOCJ1kPsVg"],
    "The Weather Channel": ["Weather Channel", "AERMXq8CBCQ"],
    "FOX Weather": ["FOX Weather", "MjMBqmcyrms"],
    "C-SPAN": ["C-SPAN", "YsUiEIefQjQ"],
    "NEWSMAX": ["NEWSMAX", "VAP-os2aRJo"],
    "Bloomberg TV+": ["Bloomberg TV+", "m71BDM4lt20"],
    "TNT": ["TNT", "kAmuQECdZWY"],
    "TBS": ["TBS", "fafeZApji0Y"],
    "USA": ["USA", "Ki3e0YUTNyM"],
    "FX": ["FX", "lIMxx5Tp6mc"],
    "FXX": ["FXX", "v4_gMp-gpr8"],
    "AMC": ["AMC", "fvcHs7wIpnQ"],
    "Paramount": ["Paramount", "11JRBat3lJQ"],
    "SYFY": ["SYFY", "HYOkr2hzVz0"],
    "Freeform": ["Freeform", "FQBoZag4oac"],
    "BBC America": ["BBC America", "HP7WCSCwPWc"],
    "ION": ["ION", "uHfiBcU6PuM"],
    "Turner Classic Movies": ["TCM", "9av9pOXjzCs"],
    "Comedy Central": ["Comedy Central", "H0MU1D4aWjk"],
    "Adult Swim": ["Adult Swim", "mWeRPGs8964"],
    "truTV": ["truTV", "8jjCh2XIR9k"],
    "TV Land": ["TV Land", "PUExNcZw5VU"],
    "Bravo": ["Bravo", "pzPmMCZ5dHA"],
    "E!": ["E!", "-r2lRMebhrQ"],
    "BET": ["BET", "HxJrebAJR_o"],
    "MTV": ["MTV", "RvtB8mrMw7w"],
    "VH1": ["VH1", "7P-EfuLPOIY"],
    "CMT": ["CMT", "qKk5Fw8zLMw"],
    "OWN": ["OWN", "yd2S2clO-wU"],
    "Hallmark Channel": ["Hallmark", "E0zK3WwlEYs"],
    "HGTV": ["HGTV", "LFH_EQBC3yY"],
    "Food Network": ["Food Network", "JQMxU2ra9nc"],
    "Discovery Channel": ["Discovery", "sLCBBEjD9fA"],
    "TLC": ["TLC", "VKILIRITCkw"],
    "ID": ["ID", "X20fuHIwGTA"],
    "Travel Channel": ["Travel Channel", "zRRDr_fmLgw"],
    "Animal Planet": ["Animal Planet", "BIjt5D4ghi4"],
    "Nat Geo": ["Nat Geo", "hBQj6qlfBNQ"],
    "Magnolia Network": ["Magnolia", "OH_UKR4xUWU"],
    "Smithsonian Channel": ["Smithsonian", "-qVzVIsTdvk"],
    "Oxygen True Crime": ["Oxygen", "UalVsVibNlc"],
    "Disney Channel": ["Disney Channel", "nA2GqMY7HDQ"],
    "Disney Junior": ["Disney Junior", "iNkRMtZS23c"],
    "Disney XD": ["Disney XD", "gZnWqA2sX-w"],
    "Nickelodeon": ["Nickelodeon", "eQKy_E91ZqI"],
    "Nick Jr.": ["Nick Jr.", "SjFuus8Cvew"],
  };
  // Other national channels, so they are not mistaken for local stations.
  const NATIONAL = new Set(["All Reality We TV", "Acorn TV Mysteries", "MTV Classic", "YouTube TV Zen", "Cozi", "FOX SOUL", "World at War", "Game Show Network", "Pop", "Sony Movies", "HSN", "The Nest", "Galavision", "The Walking Dead Universe", "Discovery Turbo", "Dabl", "True CRMZ", "WE tv", "C-SPAN2", "C-SPAN3", "Nat Geo Wild", "Cinevault Westerns", "Nicktoons", "Univision", "TeenNick", "Scripps News", "Start TV", "HBCU GO", "Comet TV", "Localish", "Local Now", "FXM", "Pets.TV", "AWE", "UniMas", "Hallmark Family", "Hallmark Mystery", "GREAT", "SundanceTV", "QVC", "Pickleball TV", "BET Her", "T2", "Tales from the Crypt", "JusticeCentral.TV", "Comedy.TV", "Cheddar", "CHARGE!", "MTV2", "TUDN", "One America News", "Love After Lockup We TV", "GFAM", "GLIV", "Recipe.TV", "ROAR", "Bloomberg Originals", "Cars.TV", "Bounce", "IFC", "theGRIO", "Stories by AMC", "ABC News Live", "NBC News NOW", "beIN SPORTS XTRA", "beIN Sports", "GMA Pinoy TV", "NBCSN Extra", "PlayersTV", "Stadium", "RACER Network", "SHOxBET", "Showtime Women", "Showtime 2", "Fight Network", "Showtime West", "Showtime Showcase", "Showtime Next", "Showtime Family Zone", "Showtime Extreme", "CNBC", "Billiard TV", "Showtime East", "Zee Punjabi", "Zee Tamil", "Zee Kannada", "Zee Talkies", "Zee Classic", "Zee Anmol", "Zee Cinemalu", "Zee Bangla", "ZEE Channel: &TV", "Zee TV USA", "Zee Bollywood", "Zee Cinema", "Zee Marathi", "Zee Telugu", "Zee Keralam", "Zing USA", "Zee World", "Alpha ETC Punjabi", "NFL ST - FOX", "NFL ST - CBS", "IMPACT Wrestling Channel", "Bloomberg TV+ 4K", "GMA Life TV", "GMA News TV", "ESPN Alt 4K", "Tennis Channel", "USA 4K", "Law & Crime", "Court TV", "HBO Hits East", "HBO Movies East", "HBO Drama East", "HBO Comedy East", "HBO East", "HBO Max 2", "HBO Latino East", "FanDuel TV", "FanDuel Racing", "NASA+ Earth Views", "NASA+", "Cinemax Classics HD", "Cinemax Hits East", "Cinemax Latino", "Cinemax Action East", "Cinemax East", "Here TV", "MGM+ Marquee", "MGM+ East", "MGM+ Drive-In", "MGM+ Hits", "Cartoon Network", "The Walking Dead Channel", "AMC+", "STARZEncore East", "STARZ Comedy", "STARZEncore Classic", "STARZEncore West", "STARZ inBlack", "STARZ Edge", "STARZEncore Westerns", "STARZ Kids & Family", "STARZ Cinema", "STARZEncore Español", "STARZEncore Action", "STARZEncore Suspense", "STARZEncore Family", "STARZ West", "STARZEncore Black", "STARZ East", "The Filipino Channel", "PokerGO+", "Huntstream", "MLF-Bass Channel", "Willow 2", "Outside", "Willow", "NFL RedZone", "VSiN", "ScreenPix Action", "ScreenPix Voices", "ScreenPix", "ScreenPix Westerns", "FOX Soccer Plus", "SportsGrid", "Sports on HBO Max 1", "Sports on HBO Max 2", "Sports on HBO Max 3", "Sports on HBO Max 4", "Sports on HBO Max 5", "Sports on HBO Max 6", "Sports on HBO Max 7", "Sports on HBO Max 8", "Sports on HBO Max 9"]);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const q = (text) => JSON.stringify(String(text)); // a JSON string is valid YAML

  if (location.hostname !== "tv.youtube.com" || !location.pathname.startsWith("/live")) {
    alert("Open https://tv.youtube.com/live first, then run this again.");
    return;
  }
  document.getElementById("ltv-finder")?.remove();
  const box = document.createElement("div");
  box.id = "ltv-finder";
  box.style.cssText = "position:fixed;top:16px;right:16px;z-index:99999;width:460px;max-width:calc(100vw - 32px);background:#fff;color:#202124;padding:16px;border-radius:12px;box-shadow:0 4px 24px #0006;font:14px/1.4 Roboto,Arial,sans-serif";
  const status = document.createElement("div");
  status.textContent = "Reading your guide...";
  box.append(status);
  document.body.append(box);

  let scroller;
  for (let i = 0; i < 20 && !scroller; i++) {
    const row = document.querySelector("ytu-epg-row");
    for (let e = row?.parentElement; e && !scroller; e = e.parentElement) {
      if (e.scrollHeight > e.clientHeight + 200 && /auto|scroll/.test(getComputedStyle(e).overflowY)) scroller = e;
    }
    if (!scroller) await wait(500);
  }
  if (!scroller) {
    status.textContent = "Could not find the guide. Wait for it to load, then run this again. If it keeps failing, YouTube TV may have changed its page.";
    return;
  }

  const noLink = new Set(); // names of rows without a watch link
  const found = new Map(); // code -> { name, logo }
  const grab = () => {
    for (const row of document.querySelectorAll("ytu-epg-row")) {
      const net = row.querySelector(".network");
      const link = row.querySelector('a[href*="watch/"]');
      const name = net?.innerText.trim().replace(/\s+/g, " ");
      const code = link?.getAttribute("href").split("watch/")[1].split(/[?&#]/)[0];
      if (name && /^[\w-]+$/.test(code ?? "")) {
        const src = net.querySelector("img")?.src ?? "";
        const logo = /^https:\/\/[\w.-]+\//.test(src) ? src.replace(/=w\d+.*$/, "=w180-h180-p-ns-nd-rw") : "";
        if (!found.has(code) || logo) found.set(code, { name, code, logo });
      } else if (name) noLink.add(name);
    }
  };
  scroller.scrollTop = 0;
  await wait(800);
  for (let last = -1, still = 0; still < 3;) {
    grab();
    status.textContent = `Reading your guide... ${found.size} channels so far. Keep this tab in front.`;
    scroller.scrollTop += Math.max(300, scroller.clientHeight * 0.6);
    await wait(450);
    still = scroller.scrollTop === last ? still + 1 : 0;
    last = scroller.scrollTop;
  }
  grab();
  scroller.scrollTop = 0;

  const all = [...found.values()];
  const local = all.filter((c) => !(c.name in BUILT_IN) && !NATIONAL.has(c.name));
  const missing = [...noLink].filter((n) => !(n in BUILT_IN) && !NATIONAL.has(n) && !all.some((c) => c.name === n));
  // Only replace a built-in code when the guide clearly has one, different, code.
  const changed = Object.entries(BUILT_IN).flatMap(([name, [label, code]]) => {
    const hits = all.filter((c) => c.name === name);
    return hits.length === 1 && hits[0].code !== code ? [[label, hits[0].code]] : [];
  });

  status.textContent = `Found ${all.length} channels. Untick anything that is not a local station, copy the settings, then paste them into the card.`;
  const list = document.createElement("div");
  list.style.cssText = "max-height:180px;overflow:auto;margin:8px 0";
  const area = document.createElement("textarea");
  area.readOnly = true;
  area.setAttribute("aria-label", "Card settings");
  area.style.cssText = "width:100%;height:180px;box-sizing:border-box;font:12px/1.4 monospace";
  const boxes = local.map((c) => {
    const label = document.createElement("label");
    label.style.cssText = "display:block;padding:2px 0";
    const tick = document.createElement("input");
    tick.type = "checkbox";
    tick.checked = true;
    tick.addEventListener("change", () => render());
    label.append(tick, ` ${c.name}`);
    list.append(label);
    return [tick, c];
  });
  if (!local.length) list.textContent = "No local stations found. Check that you are signed in and in your home area.";
  if (missing.length) {
    const note = document.createElement("div");
    note.style.cssText = "color:#b3261e;margin-bottom:8px";
    note.textContent = `No code available right now for: ${missing.join(", ")}. If one is a station you want, run this again later, signed in to the account with your YouTube TV plan.`;
    box.append(note);
  }
  const render = () => {
    const picked = boxes.filter(([tick]) => tick.checked).map(([, c]) => c);
    const lines = ["type: custom:live-tv-channels-card"];
    if (picked.length) {
      lines.push("groups:", "  - name: Local", `    columns: ${Math.max(2, Math.ceil(picked.length / 3))}`, "    channels:");
      for (const c of picked) {
        lines.push(`      - name: ${q(c.name)}`, `        code: ${q(c.code)}`);
        if (c.logo) lines.push(`        logo: ${q(c.logo)}`);
      }
    }
    if (changed.length) lines.push("codes:", ...changed.map(([n, code]) => `  ${q(n)}: ${q(code)}`));
    area.value = `${lines.join("\n")}\n`;
  };
  render();
  const button = (text, run) => {
    const b = document.createElement("button");
    b.textContent = text;
    b.style.cssText = "margin:8px 8px 0 0;padding:8px 14px;border:0;border-radius:8px;background:#c4161c;color:#fff;font:inherit;cursor:pointer";
    b.addEventListener("click", () => run(b));
    return b;
  };
  box.append(list, area,
    button("Copy settings", async (b) => {
      try { await navigator.clipboard.writeText(area.value); } catch { area.select(); document.execCommand("copy"); }
      b.textContent = "Copied";
    }),
    button("Close", () => box.remove()));
})();
