# 🔥 HOLM Radiator Card

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
![Version](https://img.shields.io/github/v/release/kaaribou/holm-radiator-card)
![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2025.1%2B-03a9f4)

🇫🇷 Français · [🇬🇧 English](README.en.md)

**Vos radiateurs électriques à fil pilote, enfin lisibles : on voit d'un coup d'œil le mode, s'il chauffe vraiment, et ce qu'il consomme.**

HOLM Radiator Card est faite pour les **radiateurs électriques à fil pilote** (entité `select` avec les modes Arrêt / Hors-gel / Éco / Confort −2 / Confort −1 / Confort) et fonctionne aussi avec une entité `climate` à préréglages. Chaque mode a son ambiance, et le radiateur **s'anime seulement quand il consomme réellement**.

> ✨ **Zéro YAML.** On choisit le radiateur : la puissance, l'énergie du jour et la température de la pièce sont **trouvées automatiquement** (même appareil, même pièce).

### En bref

- 🎨 **Une ambiance par mode** : Confort (lueur chaude et ondes de chaleur), Confort −1 / −2 (ambre plus doux), Éco (vert apaisé), Hors-gel (givre), Arrêt (sobre).
- ⚡ **Animation réelle** : les ondes de chaleur ne montent que si le radiateur consomme ; sinon « en attente ».
- 📊 **Trois chiffres utiles** : puissance instantanée, **énergie du jour** (statistiques de Home Assistant, sans helper) et température de la pièce.
- 🔘 **Six modes en un toucher**, réponse immédiate à l'écran.
- 📐 **Deux présentations** : carte (deux par ligne sur mobile) ou **compacte** sur une ligne, avec la **température de la pièce** dans une pastille.
- 🔎 **Détection automatique** des capteurs de puissance, d'énergie et de température, modifiables si besoin.
- ⏱️ **Minuteur d'arrêt** (option) : « chauffe pendant 1 h puis arrête-toi », avec le décompte sur la carte.

| Présentation carte | Présentation compacte |
|---|---|
| ![Carte](docs/images/cartes.png) | ![Compacte](docs/images/compacte.png) |


### 🆕 Nouveautés de la 1.3.0

- 🌡️ **Température de la pièce en présentation compacte** ([#1](https://github.com/kaaribou/holm-radiator-card/issues/1), idée de kurtenweb) : une pastille avec l'icône maison-thermomètre, juste avant les boutons de mode. Elle reprend exactement celle de **HOLM Climate Card** (même icône, même typographie, mêmes dimensions) pour que les deux cartes se ressemblent dans un même tableau de bord. Un toucher ouvre l'historique de la sonde. Voir [Présentation compacte](#présentation-compacte).

### Nouveautés de la 1.2.0

- ⏱️ **Minuteur d'arrêt** : un bouton chronomètre sur la carte ouvre une fenêtre pour choisir une durée (15 min à 8 h) et démarrer. Si le radiateur est à l'arrêt, il passe en Confort (ou le mode de votre choix) ; à la fin, il **s'arrête tout seul**. Le décompte s'affiche sur la carte, avec **+15 min**, **Pause** et **Annuler**.
- 🪄 **Création en un clic** dans l'éditeur : le bouton « Créer le minuteur et l'arrêt automatique » crée le minuteur et l'automatisation d'arrêt pour vous (compte administrateur).

Voir [Minuteur d'arrêt](#minuteur-darrêt) plus bas.

### Nouveautés de la 1.1.0

- 🌍 **La carte parle 8 langues** : français, anglais, allemand, espagnol, italien, néerlandais, portugais et polonais, éditeur compris. Elle suit la langue de votre profil Home Assistant (anglais si votre langue n'est pas traduite) ; l'option `language` permet d'en imposer une.

---

## Installation

### Avec HACS (recommandé)

1. HACS → menu ⋮ → **Dépôts personnalisés**.
2. Ajoutez `https://github.com/kaaribou/holm-radiator-card`, catégorie **Tableau de bord** (*Dashboard / Plugin*).
3. Recherchez la carte → **Télécharger**.
4. Rechargez la page (Ctrl + F5).

### Manuellement

1. Copiez `dist/holm-radiator-card.js` dans `config/www/community/holm-radiator-card/`.
2. **Paramètres → Tableaux de bord → ⋮ → Ressources → Ajouter** : `/local/community/holm-radiator-card/holm-radiator-card.js`, type **Module JavaScript**.
3. Rechargez la page.

---

## Utilisation

Ajoutez la carte **HOLM Radiateur** depuis le sélecteur de cartes et choisissez votre radiateur.

```yaml
type: custom:holm-radiator-card
entity: select.radiateur_salon
```

Les libellés des modes sont reconnus automatiquement, en anglais ou en français (`Comfort` / `Confort`, `Eco`, `Anti-freeze` / `Hors-gel`, `Comfort-1`, `Comfort-2`, `Off` / `Arrêt`). Avec une entité `climate`, ce sont ses préréglages qui servent de modes.

## Présentation compacte

Avec `layout: compact`, le radiateur tient sur une ligne : son icône, son nom et son mode (avec la puissance quand il chauffe), le chronomètre du [minuteur](#minuteur-darrêt) s'il est configuré, la **pastille de température**, puis les six boutons de mode.

![Carte HOLM Climate et radiateurs en présentation compacte](docs/images/compacte-temperature.png)

*En haut, une carte HOLM Climate compacte ; dessous, deux radiateurs : la pastille de température est la même sur les deux cartes ([#1](https://github.com/kaaribou/holm-radiator-card/issues/1)).*

- **Pastille de température** (🏠 21,8°) : la température de la pièce, avec une décimale. Elle vient de la sonde détectée dans la même pièce que le radiateur, de celle choisie dans **Capteur de température** (`temperature_entity`), ou du thermostat lui-même pour une entité `climate`.
- **Un toucher** sur la pastille ouvre la fiche de la sonde, avec son historique.
- **Masquer** : décochez **Température pièce** (`show_temperature: false`) ; l'option masque aussi la température en présentation carte. Sans sonde trouvée, la pastille n'apparaît pas.
- **Sur une carte étroite** (téléphone), les boutons de mode passent sur une deuxième ligne ; le nom, le chronomètre et la pastille restent sur la première.

```yaml
type: custom:holm-radiator-card
entity: select.radiateur_salle_de_bain
layout: compact
temperature_entity: sensor.salle_de_bain_temperature   # facultatif : détectée sinon
```

## Minuteur d'arrêt

Pour chauffer une pièce un moment puis l'oublier : salle de bain, sèche-serviette, salle de cinéma, chambre d'amis…

| Sur la carte | Choisir la durée | Pendant le décompte |
|---|---|---|
| ![Décompte sur la carte](docs/images/minuteur-cartes.png) | ![Choix de la durée](docs/images/minuteur-choix.png) | ![Décompte](docs/images/minuteur-decompte.png) |

- Le **bouton chronomètre** apparaît dans l'entête de la carte (et dans la version compacte). Quand le minuteur tourne, il affiche le temps restant.
- Un toucher ouvre la fenêtre : choisissez **15 min, 30 min, 1 h, 2 h, 4 h ou 8 h**, puis **Démarrer**. L'heure d'arrêt est indiquée.
- Si le radiateur était **à l'arrêt**, il passe en **Confort** (ou le mode choisi avec `timer_mode`) au démarrage. S'il chauffait déjà, il garde son mode.
- Pendant le décompte : **+15 min**, **Pause / Reprendre** et **Annuler**.
- À **0**, le radiateur passe sur **Arrêt**. Mettre le radiateur sur Arrêt à la main annule aussi le minuteur.

Le minuteur est une entité `timer` de Home Assistant et l'arrêt est fait par une automatisation : tout continue **même si aucun écran n'est ouvert**, et survit à un redémarrage.

**Mise en place** : dans l'éditeur de la carte, en bas, cliquez sur **Créer le minuteur et l'arrêt automatique** (compte administrateur). La carte crée le minuteur `timer.arret_programme_…` et l'automatisation « HOLM Radiateur — Arrêt programmé … », puis remplit l'option `timer_entity`.

![Éditeur : minuteur](docs/images/minuteur-editeur.png)

> 💡 Vous voulez aussi une notification à la fin ? Ouvrez l'automatisation « HOLM Radiateur — Arrêt programmé … » dans **Paramètres → Automatisations** et ajoutez une action de notification.

## Options

| Option | Description | Par défaut |
|---|---|---|
| `language` | Langue : `fr`, `en`, `de`, `es`, `it`, `nl`, `pt`, `pl` | celle du profil |
| `entity` | Radiateur : `select`, `input_select` ou `climate` (**obligatoire**) | — |
| `name` | Nom affiché | nom de l'entité |
| `layout` | `card` (carte) ou `compact` (une ligne) | `card` |
| `show_power` / `show_energy` / `show_temperature` | Afficher la puissance / l'énergie du jour / la température (en compacte : la pastille de température) | `true` |
| `power_entity` / `energy_entity` / `temperature_entity` | Capteurs à utiliser à la place de ceux détectés | automatique |
| `icon` | Icône | radiateur |
| `timer_entity` | Minuteur d'arrêt (entité `timer`) : affiche le bouton chronomètre | — |
| `timer_mode` | Mode pris au démarrage du minuteur si le radiateur est à l'arrêt : `comfort`, `comfort1`, `comfort2`, `eco`, `frost` | `comfort` |
| `timer_durations` | Durées proposées, en minutes (liste) | `[15, 30, 60, 120, 240, 480]` |

## FAQ

| Problème | Solution |
|---|---|
| Pas de puissance ni d'énergie | Aucun capteur n'a été trouvé sur le même appareil : indiquez `power_entity` / `energy_entity`. |
| Pas de température | Aucune sonde dans la même pièce : indiquez `temperature_entity`, ou rangez le radiateur et la sonde dans la même pièce. |
| Un mode manque | Le radiateur ne le propose pas dans ses options. |
| Le minuteur arrive à 0 mais le radiateur ne s'arrête pas | L'automatisation d'arrêt n'est pas installée : la fenêtre du minuteur l'indique, un administrateur peut cliquer sur **Installer**. |
| La nouvelle version ne s'affiche pas | Videz le cache (Ctrl + F5). |

---

## Un petit merci ?

La carte vous plaît ? Vous pouvez m'offrir une bière 🍺

[![Offrez-moi une bière](https://img.shields.io/badge/Offrez--moi_une_bi%C3%A8re-PayPal-0070ba?logo=paypal&logoColor=white)](https://paypal.me/kaaribou)

---

## Licence

Code : licence **MIT** — © kaaribou. Voir le [CHANGELOG](CHANGELOG.md).

Fait partie de la collection **HOLM** : [Carburant HOLM](https://github.com/kaaribou/carburant-holm) · [HOLM Navbar Card](https://github.com/kaaribou/holm-navbar-card) · [HOLM Music Card](https://github.com/kaaribou/holm-music-card) · [HOLM Sentinel Card](https://github.com/kaaribou/holm-sentinel-card).
