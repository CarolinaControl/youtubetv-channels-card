/* Live TV Channels Card - tap a TV, tap a channel. MIT License.
 * Unofficial. Not affiliated with Google, YouTube or any TV network. */
const VERSION = "1.0.0";
const TAG = "live-tv-channels-card";
const DEFAULT_URL = "https://tv.youtube.com/watch/{code}";
const DEFAULT_PACKAGE = "com.google.android.youtube.tvunplugged";
const LOGO = (id) => `https://yt3.ggpht.com/${id}=w180-h180-p-ns-nd-rw`;

// [group, columns, [[name, code, logo id], ...]]. National US channels. Codes can change: see README.
const DEFAULT_GROUPS = [
  ["Sports", 5, [
    ["ESPN", "Ss3IZh2dQ2Y", "qVojEP59i3FF8X4rterBmv-O46wtRxvBEd4L6HnbRpxz0uIbv-431r_CkYAS7KCKA9RHP6xNocwF"],
    ["ESPN2", "-4oogRppJZU", "hwBIH6ajs0KRlc5PrxjfVCqh62ssKztUscHUFcEOynOUHUmndT40W-vyxoXNYX-WLSQb9Ek4z987Cg"],
    ["ESPNU", "p0TOraK6Img", "Eep5r-kg7T-GnAhEXfW1FFgLFZYMtzKSBkSO2Tssjs5lerjQwgAlmJTdo_nKOemRpmB570gzUz9AYw"],
    ["ESPNews", "hbYvuCKXj0Y", "Kk7H3buco9r6BhwouXzwSabe9saK6N7wohMVuvuae6k4ZYoXLNg_FxEG8CEC_XJ5vXVjDIqFDakFdw"],
    ["SEC Network", "iuDz6UdSjMo", "hAVXZ95QyA6B5ELlJ3ZjxIBmv61Y7RAgkN6DQZKdGUIeBd8fak7pcgUYtkrE-RN1_i0dnkV_pbHT"],
    ["ACC Network", "VasWEa--oME", "WtLnNlZoxILqO-Ssv8nYMYbnt055xgHF7mxVaegVUZEG__gFKA6-H9MAF5Nal0yNPBA-Uie0nO8"],
    ["Big Ten", "RtbXAh7Ll8E", "J636qARmYIgtj7_3J0TTBf-vzptJHiu2t2RwlpYfPv0CcdGDaLGHE4RSjPcL-qXdOrt7-LF9hsrv"],
    ["FS1", "My8M2t67Dqw", "thwdafqqkdn3hdrOvvsvngRlxEB2W8GOOgeGM5D6W_aoKprc37miEhKO5-q1lvNAY63XejLl8pRK"],
    ["FS2", "529aYXvUF_M", "pld7BSaY2gkE9VhuJTdy6_QwID4VtxmtBYlueIutZa27HOJvF29S7yZQp0odReLQUkABMq6apwak"],
    ["NFL Network", "kxXL6iseurc", "IuY4w91B-kITPAhtocGjjbapgxe5Jop5MlU8b4uUT3444lBUErmxdqJL5H4cWd86TEVP-absl20alw"],
    ["NBA TV", "_KC2A5kGvLU", "lwNmuM6cV_kH2dT408Q5HBdKCf7gKM2A7yh_cclROgG5urRy9qvfoSsUhkUZX94xH6rg9m4bAw"],
    ["NBCSN", "oHFh9vgZlXY", "xCTmggRwUTEQALfdi53K_thP9_Sywxz_-vVFCnvCIriGV7c2ytZO-iRSmnXyEouB679PQMR9yJo"],
    ["CBS Sports", "fGRTFzKDNAc", "khhpq9spRVYVJpYxk0fQi6rAGIvuqvQ2ypnDbpUxjiPJIVSFq9hwE1RPp6fTIg-68lr3buj-1ajV"],
    ["Golf Channel", "H4XVDtG277M", "04MK8xlwm_vPr5tkUyGD39-Ecrmbfma2-NmrzLDKNqnVSX_HfNoxQ0iakOUHkoP_2VmQMx4aXpKd"],
  ]],
  ["News & Weather", 5, [
    ["CNN", "AW9-z6zluec", "RZ5eDBOHowGukv9TZ8XAkCjzQ7Ihbw2L3Z1bJHjUbhnwVHFHS-661QK_qKHe-lE_inBQUAVmPY8K"],
    ["FOX News", "d0I6zx9zBg4", "YwzCgGcjCay_O89TiAYoP7mRSVS_KewMlxk8MlHxKsXzTQum2L3PxXkHZjb0GKG38Z0COFEzCbMQ"],
    ["MS NOW", "VlWoYVR-sj0", "EmL2SojZWhcSnGOXmDzCf13QsYeHKhwkUiWZp5pGeeUU3E8NsJbz2Dqu6liyuDRcLvccF-Mz-gtA"],
    ["FOX Business", "4EtVqCMzJok", "fJuwb6zxeBfBeW3wy_mFjHnH87tINxeUcE7IXVPtCGOWboH3p-x16sCdGFvaMpCMzPJZdvSRyAWO"],
    ["HLN", "W47KnYV-tBI", "oBMOIptDWpA4N1wjMIfNY5t3iKrnBEKJnQDZ2DairRhLLj-YGe4JjjqLDXCgHTHD9k_Lk505kNc"],
    ["BBC News", "4H6ju8MjZTI", "GFnkZ1Z_eM344vtkg5WgHbfnABkcZ0ZaM_yS8AYrqZAINAH1sVmraKcGlFQ6Qmh6uAXnBbIbgA78"],
    ["NewsNation", "sljK5vlTcRk", "aomxAvMoWX1xYEiVIaOe9nm_cCppreHY9wyP4ByMVoYWbVgcy1Izc-9VRZ4qOtgxiiLCE85lhZR6"],
    ["LiveNOW", "mSOCJ1kPsVg", "c-o-XEHtnLDK7f2AnPkleOTTctdNFTEmM-pY23q-U9Ao84xbMwExzcYFD-23YX104AMY0WsLRPik9w"],
    ["Weather Channel", "AERMXq8CBCQ", "Kce3lhb1EwNLB0ajuKWV2W_F5TXk-P70RB3Z2zIpsaJvCx6opOd-DA-Olx72o6uxHmhdTHHk22o"],
    ["FOX Weather", "MjMBqmcyrms", "WMenEEPDRBQb2HvF5IFLoHoxAxMwzLv1dQ5GoPsDkBwK-iQy96Z1OWS18NyFgGo7fywFffvVLaZMNA"],
    ["C-SPAN", "YsUiEIefQjQ", "6ZKjrZQaEOi9OMQ0V4DkJWF9pBOMgmwF3163KjX1RwacpgowlSMXnApPfIupd_Ag5YCCWcVrWst2Wg"],
    ["NEWSMAX", "VAP-os2aRJo", "V4NZf9bpFZ12zFbCpAEcEcdhLYKycIAp6aCZ8RbimcQw-VopHwRIlR1a-JfdITZF3y2aDhwnXS79CQ"],
    ["Bloomberg TV+", "m71BDM4lt20", "pMmuyWhNx3fitPqM7ZxicoOuhQfIpdzGzXgUCy_dP4SdhcxGca-oSgu3kvRQmVU0cUNaRygN9ojzZQ"],
  ]],
  ["Shows & Movies", 4, [
    ["TNT", "kAmuQECdZWY", "ResZjOCfPklZIyzwjCHmSA0vUqYewchJFVb3WChU1EO1cvqei7ZBr-FQEKTKkGdeR9L7o4jjbnKE"],
    ["TBS", "fafeZApji0Y", "FaPLn44fnF1Ntn8KkZtaEpVTyQBVxDJnRbbUOc5whGiO_z-U64b6pQ51rkejJa1GIGk2SEM1Uhrc"],
    ["USA", "Ki3e0YUTNyM", "ecqrjoU5NEmiMAsidd4IcAcVLOVlIU3Lefwgop2hw2eVXvCleVgZUmKwdcAGPHwn-wEQps8NumPGxQ"],
    ["FX", "lIMxx5Tp6mc", "JrOxmfn_qOkPx-95hRfK7dxDAFdz8XyoMkZSpv-2qR0IxzZKFajjz-_n11WuVlIdUGqGuoqXAOVb"],
    ["FXX", "v4_gMp-gpr8", "nWUz5FbTXFWYF12_wutIBjPOL6U5cdidWZH7KWk56vMLD6V5le2iMgBacPMmLnbhrWO9NClQotDK"],
    ["AMC", "fvcHs7wIpnQ", "o-vK-nulLgoR9Ex4CoA6hfdQa0jZIlOot1TwptDpy6UE1p11wBhDwLukqWb7qvfAdIp8CFlaHygv"],
    ["Paramount", "11JRBat3lJQ", "iM9funJ81bqC5R020AWbSS8lW10oIlR__9VyHhxbZVF7nqPD5DYcl5GqLjYOwTuO_XXVhflpO2ef"],
    ["SYFY", "HYOkr2hzVz0", "xga3RCfcTxqhWHN3kf2EM-bhb5ia9FmtrgZBuJRqLTvljkG9qHtB8EFRRuWlYjtRp4T-B19yoRPi"],
    ["Freeform", "FQBoZag4oac", "WQq_vGgSk5C234znlagh9xeXDsS7ea4bUuL_LoN4sYAe8h3bYfXFPOOrD2B6kRGB69tdTyCHAyY"],
    ["BBC America", "HP7WCSCwPWc", "_p-1X5yQLoIEMAncxkXAZg-VUaFmr6cajdCO5Yk1aOIh-FMXpkjZgYReTfpijSvoOa2QK8t4iU_vRQ"],
    ["ION", "uHfiBcU6PuM", "MUKIiMdee_7RVmqy4FoPqkBzlfMdB2dWEGxunz3DcxkUutBQlpF7nHui-Ta4HSMBIMS0hFw-W5uy"],
    ["TCM", "9av9pOXjzCs", "7_L_OkCrQdsknzNvPVlnL4yKTZgz33wjlYqFSLg8F1QiaPyUtYxaNbie2quyTvgdh1ZVP_ExXarvdg"],
  ]],
  ["Comedy, Music & Reality", 4, [
    ["Comedy Central", "H0MU1D4aWjk", "kXan2mYCX4kqrNj8EDS0DY1MKmNYjMawhFwOod1UHD3-TocltIKsw2ayaSyLZAKb4r6Z9feIs1U"],
    ["Adult Swim", "mWeRPGs8964", "-EbnPK70YLRbWyt-_3NKUqsrmmK_6Dsmw7Z_507GJCi0rWIJeDjrNZxfuC5Tm68zGLubU2hB4uMS"],
    ["truTV", "8jjCh2XIR9k", "Tc_OSeUWv7H9cSR1ljKyCZReze53UJE6NCl63DFUznCxRf23PFhPSblh4NcA2QcWYE1AHnwIYS91"],
    ["TV Land", "PUExNcZw5VU", "yHiyyLtD5IMMADKJpdRK1Rpl5cNZKPhLl8u66dOD0t6CgEvCe23QGKN1UZsMnNeKFwC1eLTcgPtITA"],
    ["Bravo", "pzPmMCZ5dHA", "4q7Q9YOnRQEBNl3SXmOAiOFmqB84XtR6JGNDfVr0m1Bp1l1w6Xv82ToAnP-5KeCYEgRsd7PJkQ4sIQ"],
    ["E!", "-r2lRMebhrQ", "gSaFzyUTm_VNiaPT_Gidk3JSYesiAc3eESnnj6AY1pRL1j8FGXk3yBgb-4pmMDobbvOnOuxIyueSZA"],
    ["BET", "HxJrebAJR_o", "WJOyTE_1gFraoU5ZQA2JojcGnp0IJh_Knj8TdlSVd9BBMl-exFZLCsTrTRa0SkhdPWZo5ym5UqKy"],
    ["MTV", "RvtB8mrMw7w", "5gWJxRI0WOms90P7H5OIIXZuByP8O2ompA9UIrA8zKyiAVxMumwZAq3dZqx5p4yplC6jU2GlO9eO5Q"],
    ["VH1", "7P-EfuLPOIY", "oa9B0WO1FJz_sQQmu6tDcbAun1gvgKb-_0_SyX5WISKA8M8lrm8wEJ7xMwGpurVbszO5JWe8jmgN"],
    ["CMT", "qKk5Fw8zLMw", "oYyMWfVnXZbha7kNuS-FjlCCT6h9LkLanVU8ecIIXl18kqYCDXH_AosP9MxV4zJzvvAhCFPywqk"],
    ["OWN", "yd2S2clO-wU", "cs48EGOPtttUsscPZVZlXOop8JpY2kZqIgpSrsRpkkgidFrLZx0frElCML56hadAaHyaA3CQm-4"],
    ["Hallmark", "E0zK3WwlEYs", "-SIcEbgEzolmioayJCqXkvnZq0ZdPik1fxi7ELLvwqEu0dz-4sl3xB_EvEshTPBi47cnzwvkS9VV1A"],
  ]],
  ["Home & Discovery", 4, [
    ["HGTV", "LFH_EQBC3yY", "yIe0X-W_LHm4HtqxH86Kuer16MbbHd5MIfEUk7NW5YyA3DiVwBWQyisdymGFub8Cp3GXkSDM_2Y"],
    ["Food Network", "JQMxU2ra9nc", "tZT_W0Llh2USLly9uNmgT9HdPm5LqftoZU3d0-InSq2amVB27fyHIlAiYTKBZ66bvyt0V7ZGBiJaFw"],
    ["Discovery", "sLCBBEjD9fA", "FxpxjZamVdZDaJ4sJG4QJxSZbj0d5q16A_d6qUMX8nR2yZfxVcDZSPUHA0FwZsCxJFM-i0oHmIw"],
    ["TLC", "VKILIRITCkw", "h3kuqfQK0gDWKXsNkvPjESsn2o1sFyOF5nZcYi1bi0g65zy8RCzBWExQgiJMU8wuRAF64Q0MV3e5hA"],
    ["ID", "X20fuHIwGTA", "0em-Ox1g31jyexO13J-B_sfcVoV-dO_b2k3hhobbliMc-JaaoBoZC6TOInab9GQRv02-8jy1-zU"],
    ["Travel Channel", "zRRDr_fmLgw", "bsZ0GLJy2Iauk6RTXfo4a2PLoyaZn-B3uP3XZ-JAf5lZ_uFbaTJxRAtDAO0PbSC7yYcHLwXQpSCW"],
    ["Animal Planet", "BIjt5D4ghi4", "825pVVDg3Z7f_FOEjvwQxg4fhovfHyHVoh3nQgJsMH0iatOJuIuceLyVZIJyTAksax7wHymOq034"],
    ["Nat Geo", "hBQj6qlfBNQ", "bCJ_n4hJMJmMufe8N-ePSpKwIwDpfNwPfzi6vMnZs80hbJVKPVz9DnZ00OgsYZf-L8tnDZiRvE-l"],
    ["Magnolia", "OH_UKR4xUWU", "XuiwjscSB7cKkesrvlxaEzXsa8Do0DFZ4mIuwfYCVU538zplrYs8jExWpbQl43FpE7gKWSsWnQc"],
    ["Smithsonian", "-qVzVIsTdvk", "2vHqC0KRb671Fe6iKRHnVJh5GMPDhY4Sk7_K0i1OEDP4N45gsTI9qFw-zuwn_Slara3XRp9Knok"],
    ["Oxygen", "UalVsVibNlc", "LLlFscYYLrlyCftt7yXp_tpbh3GCZ3_44o8uCrysv7jVaHzi0wtWuFXvEcgW-UKEXeWfwm-fTqk"],
  ]],
  ["Kids", 5, [
    ["Disney Channel", "nA2GqMY7HDQ", "yNsmgQiL8l7PPsthDqPY9BR1fcHXBBKarWGe92xuDgzAoxIyz3Jx4aaTdq_xMCp6pbqfZq43oqKD3Q"],
    ["Disney Junior", "iNkRMtZS23c", "C52M1SVfpPOQcQKjnpgsoPexhBFqtxgy4s4rV84uBQ8wKpMH3b4K9LCenymtMThy3G0uZnBm6RcjuQ"],
    ["Disney XD", "gZnWqA2sX-w", "apfRUzeu0vC9219cc3_s_h-6j-COZAAytfQtrhKbzifd3B5Pe_YLvUza2aaHsIGmUPPX5p42R0c"],
    ["Nickelodeon", "eQKy_E91ZqI", "jaf8xpF-o2WIz66xhl_QPonYAQcNzKlxv7zv_AEJdMGDlIavqUxl21Xi18Fe1Fkoa2svZCqpgxUu"],
    ["Nick Jr.", "SjFuus8Cvew", "yCAUMMC8zAshsY7PvolDNWF8WfEJfuGuk66crlqdPLeyXhHTqYO_M326ofMIMzOSZ6fCvh_0Tcar"],
  ]],
];

const CSS = `
:host{display:block}
ha-card{background:none;border:none;box-shadow:none;padding:0}
.tvs{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:8px;margin-bottom:6px}
.sticky{position:sticky;top:var(--header-height,56px);z-index:2;background:var(--primary-background-color);padding:8px 0}
button{font:inherit;cursor:pointer;border:none;border-radius:16px;-webkit-tap-highlight-color:transparent}
button:focus-visible{outline:3px solid var(--primary-color);outline-offset:2px}
button:active{transform:scale(.97)}
ha-icon{flex:none}
.tv{display:flex;align-items:center;justify-content:center;gap:10px;height:48px;padding:0 8px;font-size:14px;font-weight:600;background:var(--card-background-color);color:var(--primary-text-color)}
.tv[aria-pressed=true]{background:var(--live-tv-accent,#c4161c);color:#fff}
.tv.offline{opacity:.5}
h3{height:24px;margin:0 0 6px;font-size:14px;font-weight:500;line-height:24px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wrap{container-type:inline-size;--h:112px}
.fit{--h:clamp(56px,calc((100dvh - var(--top,64px) - var(--fixed)) / var(--rows)),240px)}
.band{display:grid;gap:6px 22px;margin-bottom:6px}
.grid{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:6px}
.ch{background:#fff;color:#202124;height:var(--h);min-width:0;padding:3px;border-radius:12px;display:flex;flex-direction:column;align-items:center;font-size:clamp(10px,1.5vh,20px);line-height:1.3;font-weight:500;overflow:hidden}
@container (max-width:700px){.band{grid-template-columns:minmax(0,1fr)!important}.grid{grid-template-columns:repeat(auto-fill,minmax(76px,1fr))}}
.logo{flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;font-size:1.15em;font-weight:700;text-align:center;line-height:1.15}
.logo img{height:calc(var(--h) - 42px);max-width:100%;object-fit:contain}
.name{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.msg{padding:8px 0;font-size:14px;color:var(--error-color,#db4437)}
`;

const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};
const OFFLINE = ["unavailable", "unknown", undefined];

class LiveTvChannelsCard extends HTMLElement {
  static getStubConfig(hass) {
    return { tvs: LiveTvChannelsCard.discover(hass) };
  }

  static getConfigForm() {
    const entity = (domain, integration) => ({ entity: { filter: { domain, integration } } });
    return {
      schema: [
        { name: "tvs", selector: { object: { multiple: true, label_field: "name", fields: {
          name: { label: "Name", required: true, selector: { text: {} } },
          icon: { label: "Icon", selector: { icon: {} } },
          remote: { label: "Android TV Remote entity", selector: entity("remote", "androidtv_remote") },
          adb: { label: "ADB entity (optional)", selector: entity("media_player", "androidtv") },
        } } } },
        { name: "entity", selector: { entity: { filter: { domain: "input_select" } } } },
        { name: "fit", default: true, selector: { boolean: {} } },
        { name: "kids", selector: { boolean: {} } },
        { name: "sticky", selector: { boolean: {} } },
        { name: "defaults", default: true, selector: { boolean: {} } },
      ],
      computeLabel: (s) => ({
        tvs: "TVs",
        entity: "Share the selected TV between devices (optional dropdown helper)",
        fit: "Fit everything on one screen",
        kids: "Show the Kids group",
        sticky: "Keep the TV bar at the top while scrolling",
        defaults: "Show the built-in channels",
      })[s.name],
    };
  }

  static discover(hass) {
    return Object.values(hass?.entities ?? {})
      .filter((e) => e.platform === "androidtv_remote" && e.entity_id.startsWith("remote."))
      .map((e) => ({
        name: hass.states[e.entity_id]?.attributes.friendly_name ?? e.entity_id,
        remote: e.entity_id,
      }));
  }

  setConfig(config) {
    if (config.tvs !== undefined && !Array.isArray(config.tvs)) throw new Error("tvs must be a list");
    for (const tv of config.tvs ?? []) {
      if (!tv?.name) throw new Error("Each TV needs a name");
      if (!tv.remote && !tv.adb) throw new Error(`${tv.name}: set remote, adb or both`);
    }
    if (config.groups !== undefined && !Array.isArray(config.groups)) throw new Error("groups must be a list");
    for (const g of config.groups ?? []) {
      if (!g?.name || !Array.isArray(g.channels)) throw new Error("Each group needs a name and a channels list");
      for (const c of g.channels) if (!c?.name || !c.code) throw new Error(`${g.name}: each channel needs a name and a code`);
    }
    const url = config.url ?? DEFAULT_URL;
    const pkg = config.package ?? DEFAULT_PACKAGE;
    // Both end up inside a shell command on the TV, so keep them strict.
    if (!/^[a-z][a-z0-9+.-]*:\/\/[\w./?=&%{}:-]*$/i.test(url) || !url.includes("{code}")) throw new Error("url must be a link that contains {code}");
    if (!/^[\w.]+$/.test(pkg)) throw new Error("package is not a valid app ID");
    this._config = { defaults: true, fit: true, ...config, url, package: pkg };
    this._built = false;
    if (this._hass) this._build();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    if (!this._built) this._build();
    else this._update();
  }

  getCardSize() { return 12; }
  getGridOptions() { return { columns: "full", rows: "auto" }; }

  _groups() {
    const { groups = [], defaults, kids, hide = [], codes = {} } = this._config;
    const skip = new Set(hide.map((n) => String(n).toLowerCase()));
    const builtIn = defaults ? DEFAULT_GROUPS.filter(([name]) => kids || name !== "Kids").map(([name, columns, list]) => ({
      name, columns, channels: list.map(([n, code, logo]) => ({ name: n, code, logo: LOGO(logo) })),
    })) : [];
    return [...groups, ...builtIn]
      .filter((g) => !skip.has(g.name.toLowerCase()))
      .map((g) => ({ ...g, channels: g.channels
        .filter((c) => !skip.has(String(c.name).toLowerCase()))
        .map((c) => ({ ...c, code: String(codes[c.name] ?? c.code).split("?")[0] })) }))
      .filter((g) => g.channels.length);
  }

  _build() {
    const root = this.shadowRoot ?? this.attachShadow({ mode: "open" });
    this._tvs = this._config.tvs?.length ? this._config.tvs : LiveTvChannelsCard.discover(this._hass);
    const card = document.createElement("ha-card");
    const bar = el("div", `tvs${this._config.sticky ? " sticky" : ""}`);
    this._tvButtons = this._tvs.map((tv) => {
      const b = el("button", "tv");
      b.type = "button";
      const icon = document.createElement("ha-icon");
      icon.setAttribute("icon", tv.icon || "mdi:television");
      b.append(icon, el("span", "", tv.name));
      b.addEventListener("click", () => this._select(tv.name));
      bar.append(b);
      return b;
    });
    card.append(bar);
    if (!this._tvs.length) card.append(el("div", "msg", "No TVs found. Add the Android TV Remote integration, or list your TVs in the card settings."));
    const bands = this._bands(this._groups());
    const wrap = el("div", `wrap${this._config.fit ? " fit" : ""}`);
    const rows = bands.reduce((sum, band) => sum + band.rows, 0) || 1;
    // Everything in the card that is not a button row: TV bar, headings and gaps.
    const fixed = 54 + bands.length * 30 + rows * 6 + 16;
    wrap.style.setProperty("--rows", rows);
    wrap.style.setProperty("--fixed", `${fixed}px`);
    for (const { groups } of bands) {
      const row = el("div", "band");
      row.style.gridTemplateColumns = groups.map((g) => `minmax(0, ${g.columns}fr)`).join(" ");
      for (const group of groups) {
        const section = el("section");
        const grid = el("div", "grid");
        grid.style.setProperty("--cols", group.columns);
        for (const ch of group.channels) grid.append(this._tile(ch));
        section.append(el("h3", "", group.name), grid);
        row.append(section);
      }
      wrap.append(row);
    }
    card.append(wrap);
    root.replaceChildren(el("style", "", CSS), card);
    this._wrap = wrap;
    this._measure();
    this._built = true;
    this._update();
  }

  // Pack groups side by side, up to 12 columns per band.
  _bands(groups) {
    const bands = [];
    let used = 0;
    for (const g of groups) {
      const count = g.channels.length;
      const columns = Math.min(12, Math.max(1, Math.round(Number(g.columns)) || Math.min(6, Math.max(2, Math.ceil(count / 3)))));
      if (!bands.length || used + columns > 12) { bands.push({ groups: [], rows: 0 }); used = 0; }
      const band = bands.at(-1);
      band.groups.push({ ...g, columns });
      band.rows = Math.max(band.rows, Math.ceil(count / columns));
      used += columns;
    }
    return bands;
  }

  connectedCallback() {
    this._onResize = () => this._measure();
    window.addEventListener("resize", this._onResize);
    this._measure();
  }

  disconnectedCallback() { window.removeEventListener("resize", this._onResize); }

  // How far down the page the card starts, so it can fill what is left.
  _measure() {
    if (!this._wrap || !this._config.fit) return;
    const apply = () => {
      if (this.isConnected) this._wrap.style.setProperty("--top", `${Math.max(0, Math.round(this._wrap.parentElement.getBoundingClientRect().top + window.scrollY))}px`);
    };
    apply();
    setTimeout(apply, 300); // again once the dashboard has settled
  }

  _tile(ch) {
    const b = el("button", "ch");
    b.type = "button";
    b.setAttribute("aria-label", ch.name);
    const logo = el("div", "logo");
    if (ch.logo && /^(https?:\/\/|\/)/.test(ch.logo)) {
      const img = el("img");
      img.alt = "";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.addEventListener("error", () => { logo.textContent = ch.name; });
      img.src = ch.logo;
      logo.append(img);
    } else logo.textContent = ch.name;
    b.append(logo, el("div", "name", ch.name));
    b.addEventListener("click", () => this._tune(ch));
    return b;
  }

  get _storageKey() { return `${TAG}:${this._tvs.map((t) => t.name).join("|")}`; }

  _selected() {
    let name = this._choice;
    if (this._config.entity) name = this._hass.states[this._config.entity]?.state;
    else if (!name) { try { name = localStorage.getItem(this._storageKey); } catch { /* storage is blocked */ } }
    return this._tvs.find((t) => t.name === name) ?? (this._config.entity ? undefined : this._tvs[0]);
  }

  async _select(name) {
    if (this._config.entity) {
      try {
        await this._hass.callService("input_select", "select_option", { option: name }, { entity_id: this._config.entity });
      } catch (err) { this._say(`Could not select ${name}: ${err?.message ?? err}`); }
      return;
    }
    this._choice = name;
    try { localStorage.setItem(this._storageKey, name); } catch { /* storage is blocked */ }
    this._update();
  }

  _state(id) { return id ? this._hass.states[id]?.state : undefined; }

  _update() {
    const selected = this._selected();
    this._tvs.forEach((tv, i) => {
      const b = this._tvButtons[i];
      b.setAttribute("aria-pressed", String(tv === selected));
      b.classList.toggle("offline", [tv.remote, tv.adb].every((id) => OFFLINE.includes(this._state(id))));
    });
  }

  // Home Assistant shows this as its usual pop-up message.
  _say(message) {
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message }, bubbles: true, composed: true }));
  }

  async _wake(tv) {
    const off = [tv.remote, tv.adb].some((id) => this._state(id) === "off");
    if (!off) return;
    this._say(`Waking ${tv.name}...`);
    if (tv.remote) await this._hass.callService("remote", "turn_on", {}, { entity_id: tv.remote });
    else await this._hass.callService("media_player", "turn_on", {}, { entity_id: tv.adb });
    const watch = tv.adb ?? tv.remote;
    for (let i = 0; i < 40; i++) {
      if (!["off", ...OFFLINE].includes(this._state(watch))) break;
      await new Promise((r) => setTimeout(r, 500));
    }
    await new Promise((r) => setTimeout(r, 1500));
  }

  async _tune(ch) {
    const tv = this._selected();
    if (!tv) return this._say("Pick a TV first.");
    if (!/^[\w-]+$/.test(ch.code)) return this._say(`${ch.name} has an invalid code.`);
    const run = (this._run = (this._run ?? 0) + 1); // a newer tap wins
    const link = this._config.url.replace("{code}", ch.code);
    try {
      await this._wake(tv);
      if (run !== this._run) return;
      if (tv.adb) {
        await this._hass.callService("androidtv", "adb_command", {
          command: `am start -a android.intent.action.VIEW -d '${link}' -p ${this._config.package}`,
        }, { entity_id: tv.adb });
      } else {
        await this._hass.callService("remote", "turn_on", { activity: link }, { entity_id: tv.remote });
      }
      if (run === this._run) this._say(`Sent ${ch.name} to ${tv.name}`);
    } catch (err) {
      if (run === this._run) this._say(`${tv.name}: ${err?.message ?? err}`);
    }
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, LiveTvChannelsCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: TAG,
  name: "Live TV Channels Card",
  description: "Pick a Google TV, then tap a channel logo to open it in YouTube TV.",
  preview: false,
  documentationURL: "https://github.com/CarolinaControl/live-tv-channels-card",
});
console.info(`${TAG} ${VERSION}`);
