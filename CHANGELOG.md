# Changelog

## 1.4.0
- **Historique de la température façon HOLM Climate Card** ([#2](https://github.com/kaaribou/holm-radiator-card/issues/2)) : un toucher sur la pastille (compacte) ou sur la tuile **Pièce** (carte) ouvre une fenêtre d'historique : périodes 6 h / 24 h / 48 h / 7 j, statistiques (actuelle, min, max, moyenne), courbe avec survol, thème clair.
- Propre au radiateur : bandes de couleur selon le mode (Confort, Confort −1 / −2, Éco, Hors-gel), temps passé dans chaque mode, barre et durée **En chauffe** avec un capteur de puissance, consigne en pointillés pour une entité `climate`.
- Options `temperature_tap` (`holm` par défaut, ou `more-info` pour l'historique natif) et `graph_hours` (24 h par défaut), dans l'éditeur.
- Traductions dans les 8 langues.

## 1.3.0
- **Température de la pièce en présentation compacte** ([#1](https://github.com/kaaribou/holm-radiator-card/issues/1)) : pastille 🏠 avant les boutons de mode, identique à celle de HOLM Climate Card (icône, typographie, dimensions) ; un toucher ouvre la fiche de la sonde. Suit l'option `show_temperature` ; masquée sans sonde.
- Images du README mises à jour.

## 1.2.0
- **Minuteur d'arrêt** (option `timer_entity`) : bouton chronomètre sur la carte (carte et compacte), fenêtre de choix de la durée (15 min à 8 h, option `timer_durations`), décompte sur la carte, **+15 min**, **Pause / Reprendre**, **Annuler**. Si le radiateur est à l'arrêt, il passe en Confort au démarrage (option `timer_mode`) ; à 0, une automatisation le met sur Arrêt. Mettre le radiateur sur Arrêt à la main annule le minuteur.
- Éditeur : bouton **Créer le minuteur et l'arrêt automatique** (crée l'entité `timer` et l'automatisation d'arrêt), et **Installer** si l'automatisation manque.

## 1.1.0
- **8 langues** : français, anglais, allemand, espagnol, italien, néerlandais, portugais et polonais, pour la carte et son éditeur visuel. Elle suit la langue du profil Home Assistant (anglais si la langue n'est pas traduite) ; nouvelle option `language`, aussi réglable dans l'éditeur.
- README en anglais (`README.en.md`).

## 1.0.0
Première version publique.

- Radiateur à fil pilote (`select` / `input_select`) ou entité `climate` à préréglages.
- Ambiance animée par mode (Confort, Confort −1 / −2, Éco, Hors-gel, Arrêt), animation seulement quand le radiateur consomme.
- Puissance, énergie du jour (statistiques natives) et température de la pièce, détectées automatiquement.
- Présentations carte et compacte.
