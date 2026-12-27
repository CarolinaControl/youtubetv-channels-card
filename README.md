# Live TV Channels Card

A Home Assistant dashboard card for YouTube TV on Google TV and Android TV. Pick a TV at the top, then tap a channel to open it on that TV. Everything fits on one screen, and the buttons resize to match.

![The card with a row of TVs above a grid of channels](images/screenshot.png)

The screenshot shows channel names. On your dashboard, logos load from YouTube's image servers.

## What you need

- A YouTube TV subscription, with the YouTube TV app signed in on each TV.
- The [Android TV Remote](https://www.home-assistant.io/integrations/androidtv_remote/) integration for each TV.
- Optional: the [Android Debug Bridge](https://www.home-assistant.io/integrations/androidtv/) integration. Add it if a channel opens in the wrong app. This happens when another app on the TV, such as a kiosk browser, also opens web links.

## Install

1. In Home Assistant, go to **Settings > Marketplace** (HACS on 2026.10 and older).
2. Add `https://github.com/CarolinaControl/live-tv-channels-card` as a custom repository, type **Dashboard**.
3. Install it and refresh your browser.
4. Edit a dashboard, choose **Add card** and pick **Live TV Channels Card**.

For the one-screen layout, put the card in its own view with the view type set to **Panel (single card)**. In a narrow space, such as a phone or a dashboard column, the groups stack and scroll.

## Example

```yaml
type: custom:live-tv-channels-card
tvs:
  - name: Kitchen
    icon: mdi:silverware-fork-knife
    remote: remote.kitchen_tv
    adb: media_player.android_tv_kitchen   # optional
  - name: Living Room
    icon: mdi:sofa
    remote: remote.living_room_tv
groups:
  - name: Local
    columns: 2
    channels:
      - name: My local station
        code: PASTE_CODE_HERE
        logo: /local/logos/station.png     # optional
hide:
  - Golf Channel
  - Home & Discovery
```

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `tvs` | found automatically | List of TVs: `name`, `icon`, `remote`, `adb`. Each needs `remote`, `adb` or both. |
| `entity` | none | An `input_select` that holds the selected TV, so every device shares it. Its options must match the TV names. Without it, each browser remembers its own choice. |
| `groups` | none | Your own channel groups, shown first. Each has a `name`, a list of `channels` and optional `columns`. Each channel has `name`, `code` and optional `logo`. Groups sit side by side, up to 12 columns across. |
| `fit` | `true` | Size the buttons so everything fits on one screen. |
| `kids` | `false` | Show the built-in Kids group. |
| `defaults` | `true` | Show the built-in national US channels. |
| `hide` | none | Names of channels or whole groups to leave out. |
| `codes` | none | Replacement codes for built-in channels, such as `ESPN: NEW_CODE`. |
| `sticky` | `false` | Keep the TV bar in view while scrolling. |
| `url` | `https://tv.youtube.com/watch/{code}` | Link to open. Must contain `{code}`. |
| `package` | `com.google.android.youtube.tvunplugged` | App that opens the link over ADB. |

## Add your local channels

Local stations differ by area, so they are not built in. This repository has a script that finds yours and writes the card settings for you. It reads the guide in your own browser and sends nothing anywhere.

1. On a computer, open [tv.youtube.com/live](https://tv.youtube.com/live) and sign in to the account that has your YouTube TV plan.
2. Open the browser console: `F12` on Windows, or `Cmd+Option+J` in Chrome on a Mac. Choose the **Console** tab.
3. Open [tools/find-my-channels.js](tools/find-my-channels.js), copy all of it, paste it into the console and press Enter. Chrome may ask you to type `allow pasting` first. Only paste code you trust, and read the script first if you are unsure.
4. Keep the tab in front for about a minute while the guide scrolls. Untick anything that is not a local station, then select **Copy settings**.
5. In Home Assistant, add the card, choose **Show code editor** and paste.

Your Google TVs are found automatically if they use the Android TV Remote integration. Add `tvs` to change their names, icons or order, or to use ADB.

To add one channel by hand, copy its link from the guide. The code is the part after `/watch/` and before any `?`.

## When a channel stops working

YouTube TV can change a code at any time. Run the script above again, or put the new code under `codes`, and please open an issue so the built-in list can be updated.

## Disclaimer

This is an unofficial project. It is not affiliated with or endorsed by Google, YouTube or any TV network. Names and logos belong to their owners. No logos are included in this repository.
