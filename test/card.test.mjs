import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
const dom = new JSDOM("<body></body>", { runScripts: "outside-only", url: "http://ha.local/" });
const { window } = dom;
window.console.info = () => {};
window.eval(readFileSync(new URL("../dist/live-tv-channels-card.js", import.meta.url), "utf8"));
const calls = [];
const hass = (states, entities = {}) => ({
  states: Object.fromEntries(Object.entries(states).map(([k, v]) => [k, { state: v, attributes: { friendly_name: k } }])),
  entities, callService: async (...a) => { calls.push(JSON.parse(JSON.stringify(a))); },
});
const tick = () => new Promise((r) => setTimeout(r, 5));
const make = (config, h) => {
  const c = window.document.createElement("live-tv-channels-card");
  c.setConfig(config); c.hass = h; window.document.body.append(c); return c;
};
const tap = async (c, name) => { c.shadowRoot.querySelector(`.ch[aria-label="${name}"]`).click(); await tick(); };
const tvs = [{ name: "A", remote: "remote.a", adb: "media_player.a" }, { name: "B's room", remote: "remote.b" }];
const on = { "remote.a": "on", "media_player.a": "idle", "remote.b": "on" };

let c = make({ tvs }, hass(on));
assert.equal(c.shadowRoot.querySelectorAll(".ch").length, 62);
assert.equal(c.shadowRoot.querySelectorAll(".band").length, 2);
assert.equal(make({ tvs, kids: true }, hass(on)).shadowRoot.querySelectorAll(".ch").length, 67);
await tap(c, "ESPN2");
assert.deepEqual(calls.pop(), ["androidtv", "adb_command", { command: "am start -a android.intent.action.VIEW -d 'https://tv.youtube.com/watch/-4oogRppJZU' -p com.google.android.youtube.tvunplugged" }, { entity_id: "media_player.a" }]);
c.shadowRoot.querySelectorAll(".tv")[1].click(); await tick();
assert.equal(c.shadowRoot.querySelectorAll(".tv")[1].getAttribute("aria-pressed"), "true");
await tap(c, "CNN");
assert.deepEqual(calls.pop(), ["remote", "turn_on", { activity: "https://tv.youtube.com/watch/AW9-z6zluec" }, { entity_id: "remote.b" }]);
assert.equal(make({ tvs }, hass(on)).shadowRoot.querySelectorAll(".tv")[1].getAttribute("aria-pressed"), "true", "choice is remembered");

c = make({ tvs, hide: ["home & discovery", "espn"], codes: { CNN: "NEWCODE?vp=1" }, groups: [{ name: "Local", channels: [{ name: "<b>X</b>", code: "abc'; reboot" }] }] }, hass(on));
assert.equal(c.shadowRoot.querySelectorAll(".ch").length, 62 - 11 - 1 + 1);
assert.equal(c.shadowRoot.querySelector(".ch b"), null, "names are not parsed as HTML");
let said; c.addEventListener("hass-notification", (e) => { said = e.detail.message; });
calls.length = 0; await tap(c, "<b>X</b>"); assert.match(said, /invalid code/); assert.equal(calls.length, 0, "unsafe code is refused");
await tap(c, "CNN"); assert.match(JSON.stringify(calls.pop()), /watch\/NEWCODE"/);

c = make({ tvs, entity: "input_select.tv" }, hass({ ...on, "input_select.tv": "B's room" }));
await tap(c, "FS1"); assert.equal(calls.pop()[3].entity_id, "remote.b");
c.shadowRoot.querySelectorAll(".tv")[0].click(); await tick();
assert.equal(calls.pop()[1], "select_option");

// A TV that is off is woken first, then tuned.
const h = hass({ "remote.a": "off", "media_player.a": "off" });
c = make({ tvs: [{ ...tvs[0], name: "Off" }] }, h); calls.length = 0;
await tap(c, "TNT"); assert.deepEqual(calls.map((x) => x[1]), ["turn_on"]);
c.hass = { ...h, states: hass({ "remote.a": "on", "media_player.a": "idle" }).states };
await new Promise((r) => setTimeout(r, 2300));
assert.deepEqual(calls.map((x) => x[1]), ["turn_on", "adb_command"]);

c = make({}, hass({ "remote.z": "on" }, { "remote.z": { entity_id: "remote.z", platform: "androidtv_remote" }, "remote.q": { entity_id: "remote.q", platform: "apple_tv" } }));
assert.equal(c.shadowRoot.querySelectorAll(".tv").length, 1, "TVs are discovered");
for (const bad of [{ tvs: {} }, { tvs: [{ name: "x" }] }, { url: "https://x/'{code}" }, { package: "a;b" }, { groups: [{ name: "x" }] }])
  assert.throws(() => window.document.createElement("live-tv-channels-card").setConfig(bad));
console.log("All card tests passed");
