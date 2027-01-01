# 🔥 HOLM Radiator Card

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
![Version](https://img.shields.io/github/v/release/kaaribou/holm-radiator-card)
![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2025.1%2B-03a9f4)

[🇫🇷 Français](README.md) · 🇬🇧 English

**Your pilot-wire electric radiators, finally readable: see at a glance the mode, whether it's really heating, and how much it uses.**

HOLM Radiator Card is made for **pilot-wire electric radiators** (a `select` entity with the modes Off / Frost protection / Eco / Comfort −2 / Comfort −1 / Comfort — the French “fil pilote” standard) and also works with a `climate` entity with presets. Each mode has its own look, and the radiator **only animates when it really draws power**.

> ✨ **Zero YAML.** Pick the radiator: power, today's energy and the room temperature are **found automatically** (same device, same room).

### At a glance

- 🎨 **One look per mode**: Comfort (warm glow and heat waves), Comfort −1 / −2 (softer amber), Eco (calm green), Frost protection (frost), Off (plain).
- ⚡ **Real animation**: heat waves only rise when the radiator draws power; otherwise “idle”.
- 📊 **Three useful figures**: instant power, **today's energy** (Home Assistant statistics, no helper) and room temperature.
- 🔘 **Six modes in one tap**, with instant feedback on screen.
- 📐 **Two layouts**: card (two per row on mobile) or **compact** on one row, with the **room temperature** in a pill.
- 🔎 **Automatic detection** of the power, energy and temperature sensors, editable if needed.
- ⏱️ **Off timer** (optional): "heat for 1 h, then turn off", with the countdown on the card.
- 🌍 **8 languages**: English, French, German, Spanish, Italian, Dutch, Portuguese and Polish.

| Card layout | Compact layout |
|---|---|
| ![Card](docs/images/cartes.png) | ![Compact](docs/images/compacte.png) |

*Screenshots in French — the card follows the language of your Home Assistant profile.*

### 🆕 What's new in 1.4.0

- 📈 **Temperature history like HOLM Climate Card** ([#2](https://github.com/kaaribou/holm-radiator-card/issues/2), idea by kurtenweb): tapping the temperature (pill in the compact layout, **Room** tile in the card layout) opens the same history window as HOLM Climate Card: 6 h, 24 h, 48 h and 7 d periods, statistics and a chart with hover. On top of that, **coloured bands show the radiator's mode** (Comfort, Eco, Frost protection…) and an orange bar shows **when it is really heating**. See [Temperature history](#temperature-history).
- Update: refresh the browser (Ctrl+F5); in the mobile app, reset the frontend cache.

### What's new in 1.3.0

- 🌡️ **Room temperature in the compact layout** ([#1](https://github.com/kaaribou/holm-radiator-card/issues/1), idea by kurtenweb): a pill with the house-thermometer icon, right before the mode buttons. It is exactly the one from **HOLM Climate Card** (same icon, font and size), so both cards match in the same dashboard. Tapping it opens the sensor's history. See [Compact layout](#compact-layout).

### What's new in 1.2.0

- ⏱️ **Off timer**: a stopwatch button on the card opens a window to pick a duration (15 min to 8 h) and start. If the radiator is off, it switches to Comfort (or the mode of your choice); at the end, it **turns itself off**. The countdown shows on the card, with **+15 min**, **Pause** and **Cancel**.
- 🪄 **One-click setup** in the editor: the "Create the timer and the automatic turn-off" button creates the timer and the turn-off automation for you (administrator account).

See [Off timer](#off-timer) below.

### What's new in 1.1.0

- 🌍 **The card speaks 8 languages**: English, French, German, Spanish, Italian, Dutch, Portuguese and Polish, editor included. It follows the language of your Home Assistant profile (English if your language isn't translated yet); the `language` option lets you force one.

---

## Installation

### With HACS (recommended)

1. HACS → ⋮ menu → **Custom repositories**.
2. Add `https://github.com/kaaribou/holm-radiator-card`, category **Dashboard** (*Plugin*).
3. Search for the card → **Download**.
4. Reload the page (Ctrl + F5).

### Manually

1. Copy `dist/holm-radiator-card.js` to `config/www/community/holm-radiator-card/`.
2. **Settings → Dashboards → ⋮ → Resources → Add**: `/local/community/holm-radiator-card/holm-radiator-card.js`, type **JavaScript module**.
3. Reload the page.

---

## Usage

Add the **HOLM Radiator** card from the card picker and choose your radiator.

```yaml
type: custom:holm-radiator-card
entity: select.living_room_radiator
```

Mode labels are recognised automatically, in English or French (`Comfort` / `Confort`, `Eco`, `Anti-freeze` / `Hors-gel`, `Comfort-1`, `Comfort-2`, `Off` / `Arrêt`). With a `climate` entity, its presets are used as modes.

## Compact layout

With `layout: compact`, the radiator fits on one line: its icon, name and mode (with the power while heating), the [off timer](#off-timer) stopwatch if configured, the **temperature pill**, then the six mode buttons.

![HOLM Climate card and radiators in compact layout](docs/images/compacte-temperature.png)

*At the top, a compact HOLM Climate card; below, two radiators: the temperature pill is the same on both cards ([#1](https://github.com/kaaribou/holm-radiator-card/issues/1)).*

- **Temperature pill** (🏠 21.8°): the room temperature, with one decimal. It comes from the sensor found in the same area as the radiator, from the one picked in **Temperature sensor** (`temperature_entity`), or from the thermostat itself for a `climate` entity.
- **Tap** the pill to open the [temperature history](#temperature-history).
- **Hide it**: untick **Room temperature** (`show_temperature: false`); this also hides the temperature in the card layout. Without a sensor, the pill doesn't show.
- **On a narrow card** (phone), the mode buttons move to a second line; the name, stopwatch and pill stay on the first.

```yaml
type: custom:holm-radiator-card
entity: select.bathroom_radiator
layout: compact
temperature_entity: sensor.bathroom_temperature   # optional: detected otherwise
```

## Temperature history

Tapping the temperature opens a history window, the same as in **HOLM Climate Card**:

- in the **compact** layout: the 🏠 pill;
- in the **card** layout: the **Room** tile (under the radiator).

![Temperature history of a radiator](docs/images/historique-en.png)

*Fake data.*

What the window shows, from top to bottom:

- **Header**: the radiator's name and **"Room temperature"**; on the right, the **periods** (6 h, 24 h, 48 h, 7 d; the default one comes from `graph_hours`) and the cross to close (or the Esc key, or tap outside).
- **Statistics** for the period:
  - **Current**, **Min**, **Max**, **Average**: the room temperature;
  - **Heating** (orange edge): the time the radiator really drew power (above 5 W). Only if the card knows a **power sensor**;
  - one tile per **mode** used (**Comfort**, **Comfort −1°**, **Comfort −2°**, **Eco**, **Frost protection**), edged with the mode's colour: the time spent in that mode. Off has no tile.
- **Chart**:
  - **orange line**: the room temperature (room sensor, or the thermostat's for a `climate` entity);
  - **coloured background bands**: the radiator's mode at each moment, with the colours of the card's buttons (Comfort orange, Comfort −1 / −2 amber, Eco green, Frost protection blue; nothing when off). You can see the effect of each mode on the temperature;
  - **orange bar at the bottom**: when the radiator was really heating (power sensor);
  - **white dashes**: the setpoint, for a `climate` entity that has one;
  - **hover / touch**: a bubble gives the time, temperature and mode at that moment (and the setpoint).
- **Legend**: only the items present in the period.

To keep Home Assistant's native history, choose **Tap on the temperature → Home Assistant history** in the editor (`temperature_tap: more-info`).

```yaml
type: custom:holm-radiator-card
entity: select.office_radiator
graph_hours: 48            # period opened by default (24 by default)
# temperature_tap: more-info   # Home Assistant's native history
```

## Off timer

To heat a room for a while and then forget about it: bathroom, towel rail, home cinema, guest room…

| On the card | Pick the duration | During the countdown |
|---|---|---|
| ![Countdown on the card](docs/images/minuteur-cartes.png) | ![Pick the duration](docs/images/minuteur-choix.png) | ![Countdown](docs/images/minuteur-decompte.png) |

- The **stopwatch button** shows in the card header (and in the compact layout). While the timer runs, it shows the time left.
- A tap opens the window: pick **15 min, 30 min, 1 h, 2 h, 4 h or 8 h**, then **Start**. The turn-off time is shown.
- If the radiator was **off**, it switches to **Comfort** (or the mode set with `timer_mode`) when the timer starts. If it was already heating, it keeps its mode.
- During the countdown: **+15 min**, **Pause / Resume** and **Cancel**.
- At **0**, the radiator switches to **Off**. Setting the radiator to Off by hand also cancels the timer.

The timer is a Home Assistant `timer` entity and the turn-off is done by an automation: everything keeps working **even with no screen open**, and survives a restart.

**Setup**: in the card editor, at the bottom, click **Create the timer and the automatic turn-off** (administrator account). The card creates the timer and the "HOLM Radiateur — …" automation, then fills in the `timer_entity` option.

![Editor: timer](docs/images/minuteur-editeur.png)

> 💡 Want a notification at the end too? Open the "HOLM Radiateur — …" automation in **Settings → Automations** and add a notify action.

## Options

| Option | Description | Default |
|---|---|---|
| `language` | Language: `fr`, `en`, `de`, `es`, `it`, `nl`, `pt`, `pl` | the profile's |
| `entity` | Radiator: `select`, `input_select` or `climate` (**required**) | — |
| `name` | Displayed name | entity name |
| `layout` | `card` or `compact` (one row) | `card` |
| `show_power` / `show_energy` / `show_temperature` | Show power / today's energy / temperature (compact: the temperature pill) | `true` |
| `power_entity` / `energy_entity` / `temperature_entity` | Sensors to use instead of the detected ones | automatic |
| `temperature_tap` | Tap on the temperature: `holm` (HOLM history window) or `more-info` (Home Assistant history) | `holm` |
| `graph_hours` | Period opened by default in the history, in hours (1 to 168) | `24` |
| `icon` | Icon | radiator |
| `timer_entity` | Off timer (`timer` entity): shows the stopwatch button | — |
| `timer_mode` | Mode used when the timer starts if the radiator is off: `comfort`, `comfort1`, `comfort2`, `eco`, `frost` | `comfort` |
| `timer_durations` | Durations offered, in minutes (list) | `[15, 30, 60, 120, 240, 480]` |

## FAQ

| Problem | Solution |
|---|---|
| No power or energy | No sensor was found on the same device: set `power_entity` / `energy_entity`. |
| No temperature | No sensor in the same room: set `temperature_entity`, or put the radiator and the sensor in the same room. |
| A mode is missing | The radiator doesn't offer it in its options. |
| The card is not in my language | Set `language` in the card, or open an issue to suggest a translation. |
| The timer reaches 0 but the radiator doesn't turn off | The turn-off automation isn't installed: the timer window says so, and an administrator can click **Install**. |
| The new version doesn't show | Clear the cache (Ctrl + F5). |

---

## Say thanks?

Like the card? You can buy me a beer 🍺

[![Buy me a beer](https://img.shields.io/badge/Buy_me_a_beer-PayPal-0070ba?logo=paypal&logoColor=white)](https://paypal.me/kaaribou)

---

## License

Code: **MIT** license — © kaaribou. See the [CHANGELOG](CHANGELOG.md) (in French).

Part of **HOLM — Home Orchestration & Living Management**: smart management and orchestration of the home.

Other projects: [Carburant HOLM](https://github.com/kaaribou/carburant-holm) · [Climat HOLM](https://github.com/kaaribou/climat-holm) · [Volets HOLM](https://github.com/kaaribou/volets-holm) · [HOLM HP/HC](https://github.com/kaaribou/holm-tarif) · [HOLM Lektrico](https://github.com/kaaribou/lektrico-holm) · [HOLM LaMetric](https://github.com/kaaribou/lametric-holm) · [HOLM My Menu](https://github.com/kaaribou/holm-mymenu) · [HOLM Cars](https://github.com/kaaribou/holm-cars) · [HOLM GitHub](https://github.com/kaaribou/github-holm) · [HOLM Navbar Card](https://github.com/kaaribou/holm-navbar-card) · [HOLM Climate Card](https://github.com/kaaribou/climate-card-holm) · [HOLM Music Card](https://github.com/kaaribou/holm-music-card) · [HOLM Energy Cards](https://github.com/kaaribou/holm-energy-cards) · [HOLM Power Flow Card](https://github.com/kaaribou/holm-power-flow-card) · [HOLM Ecojoko Card](https://github.com/kaaribou/holm-ecojoko-card) · [HOLM Runtime Card](https://github.com/kaaribou/holm-runtime-card) · [HOLM Covers Card](https://github.com/kaaribou/holm-covers-card) · [HOLM Floor Card](https://github.com/kaaribou/holm-floor-card) · [HOLM Security Card](https://github.com/kaaribou/holm-security-card) · [HOLM Sentinel Card](https://github.com/kaaribou/holm-sentinel-card) · [HOLM Recordings Card](https://github.com/kaaribou/holm-recordings-card) · [HOLM Smoke Card](https://github.com/kaaribou/holm-smoke-card) · [HOLM Family Card](https://github.com/kaaribou/holm-family-card) · [HOLM Govee Light Card](https://github.com/kaaribou/holm-govee-light-card) · [HOLM Leapmotor Card](https://github.com/kaaribou/holm-leapmotor-card).
