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
- 📐 **Two layouts**: card (two per row on mobile) or **compact** on one row.
- 🔎 **Automatic detection** of the power, energy and temperature sensors, editable if needed.
- 🌍 **8 languages**: English, French, German, Spanish, Italian, Dutch, Portuguese and Polish.

| Card layout | Compact layout |
|---|---|
| ![Card](docs/images/cartes.png) | ![Compact](docs/images/compacte.png) |

*Screenshots in French — the card follows the language of your Home Assistant profile.*

### 🆕 What's new in 1.1.0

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

## Options

| Option | Description | Default |
|---|---|---|
| `language` | Language: `fr`, `en`, `de`, `es`, `it`, `nl`, `pt`, `pl` | the profile's |
| `entity` | Radiator: `select`, `input_select` or `climate` (**required**) | — |
| `name` | Displayed name | entity name |
| `layout` | `card` or `compact` (one row) | `card` |
| `show_power` / `show_energy` / `show_temperature` | Show power / today's energy / temperature | `true` |
| `power_entity` / `energy_entity` / `temperature_entity` | Sensors to use instead of the detected ones | automatic |
| `icon` | Icon | radiator |

## FAQ

| Problem | Solution |
|---|---|
| No power or energy | No sensor was found on the same device: set `power_entity` / `energy_entity`. |
| No temperature | No sensor in the same room: set `temperature_entity`, or put the radiator and the sensor in the same room. |
| A mode is missing | The radiator doesn't offer it in its options. |
| The card is not in my language | Set `language` in the card, or open an issue to suggest a translation. |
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
