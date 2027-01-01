/* holm-radiator-card — https://github.com/kaaribou/holm-radiator-card — licence MIT — v1.4.0 */
/* HOLM Radiator Card — v2
 * Carte pour radiateurs électriques fil pilote (select Off/Comfort/Eco/
 * Anti-freeze/Comfort-1/Comfort-2) ou entité climate à préréglages.
 * - Ambiance selon le mode : Confort (lueur chaude + ondes de chaleur),
 *   Confort -1/-2 (ambre, plus doux), Éco (vert apaisé), Hors-gel (givre),
 *   Arrêt (sobre). Animation pleine quand le radiateur consomme réellement.
 * - Puissance instantanée, énergie du jour (statistiques natives) et
 *   température de la pièce détectées automatiquement (appareil / pièce).
 * - Option : minuteur d'arrêt (entité timer de HA + automatisation d'arrêt).
 * - Deux mises en page : "card" (défaut, 6 colonnes) et "compact" (1 ligne).
 */
(() => {
  // ---- HOLM i18n : textes écrits en français, traduits à l'affichage (en, de, es, it, nl, pt, pl) ----
  // Langue : option `language` de la carte, sinon celle du profil Home Assistant ; anglais si la langue n'est pas traduite.
  const HOLM_LANGS = ["en", "de", "es", "it", "nl", "pt", "pl"];
  const LANG_NAMES = { fr: "Français", en: "English", de: "Deutsch", es: "Español", it: "Italiano", nl: "Nederlands", pt: "Português", pl: "Polski" };
  const LOCALES = { fr: "fr-FR", en: "en-GB", de: "de-DE", es: "es-ES", it: "it-IT", nl: "nl-NL", pt: "pt-PT", pl: "pl-PL" };
  const I18N = {
    "Automatique (profil)": ["Automatic (profile)", "Automatisch (Profil)", "Automático (perfil)", "Automatica (profilo)", "Automatisch (profiel)", "Automático (perfil)", "Automatycznie (profil)"],
    "Langue": ["Language", "Sprache", "Idioma", "Lingua", "Taal", "Idioma", "Język"],
    "Titre": ["Title", "Titel", "Título", "Titolo", "Titel", "Título", "Tytuł"],
    "Titre (optionnel)": ["Title (optional)", "Titel (optional)", "Título (opcional)", "Titolo (facoltativo)", "Titel (optioneel)", "Título (opcional)", "Tytuł (opcjonalnie)"],
    "Nom": ["Name", "Name", "Nombre", "Nome", "Naam", "Nome", "Nazwa"],
    "Nom affiché": ["Display name", "Anzeigename", "Nombre mostrado", "Nome visualizzato", "Weergavenaam", "Nome apresentado", "Wyświetlana nazwa"],
    "Icône": ["Icon", "Symbol", "Icono", "Icona", "Pictogram", "Ícone", "Ikona"],
    "Couleur": ["Colour", "Farbe", "Color", "Colore", "Kleur", "Cor", "Kolor"],
    "Couleurs": ["Colours", "Farben", "Colores", "Colori", "Kleuren", "Cores", "Kolory"],
    "Entité": ["Entity", "Entität", "Entidad", "Entità", "Entiteit", "Entidade", "Encja"],
    "Entités": ["Entities", "Entitäten", "Entidades", "Entità", "Entiteiten", "Entidades", "Encje"],
    "Chargement…": ["Loading…", "Wird geladen…", "Cargando…", "Caricamento…", "Laden…", "A carregar…", "Ładowanie…"],
    "Erreur": ["Error", "Fehler", "Error", "Errore", "Fout", "Erro", "Błąd"],
    "Fermer": ["Close", "Schließen", "Cerrar", "Chiudi", "Sluiten", "Fechar", "Zamknij"],
    "Annuler": ["Cancel", "Abbrechen", "Cancelar", "Annulla", "Annuleren", "Cancelar", "Anuluj"],
    "Enregistrer": ["Save", "Speichern", "Guardar", "Salva", "Opslaan", "Guardar", "Zapisz"],
    "Supprimer": ["Delete", "Löschen", "Eliminar", "Elimina", "Verwijderen", "Eliminar", "Usuń"],
    "Ajouter": ["Add", "Hinzufügen", "Añadir", "Aggiungi", "Toevoegen", "Adicionar", "Dodaj"],
    "Monter": ["Move up", "Nach oben", "Subir", "Sposta su", "Omhoog", "Mover para cima", "W górę"],
    "Descendre": ["Move down", "Nach unten", "Bajar", "Sposta giù", "Omlaag", "Mover para baixo", "W dół"],
    "Afficher le cadre de la carte": ["Show the card frame", "Kartenrahmen anzeigen", "Mostrar el marco de la tarjeta", "Mostra la cornice della scheda", "Kaartkader tonen", "Mostrar a moldura do cartão", "Pokaż ramkę karty"],
    "Indisponible": ["Unavailable", "Nicht verfügbar", "No disponible", "Non disponibile", "Niet beschikbaar", "Indisponível", "Niedostępne"],
    "Aujourd'hui": ["Today", "Heute", "Hoy", "Oggi", "Vandaag", "Hoje", "Dziś"],
    "Hier": ["Yesterday", "Gestern", "Ayer", "Ieri", "Gisteren", "Ontem", "Wczoraj"],
    "Demain": ["Tomorrow", "Morgen", "Mañana", "Domani", "Morgen", "Amanhã", "Jutro"],
    "Batterie": ["Battery", "Batterie", "Batería", "Batteria", "Batterij", "Bateria", "Bateria"],
    "Aucune donnée sur cette période.": ["No data for this period.", "Keine Daten für diesen Zeitraum.", "No hay datos en este periodo.", "Nessun dato per questo periodo.", "Geen gegevens voor deze periode.", "Sem dados neste período.", "Brak danych w tym okresie."],
    "à l'instant": ["just now", "gerade eben", "ahora mismo", "proprio ora", "zojuist", "agora mesmo", "przed chwilą"],
    "il y a {n} min": ["{n} min ago", "vor {n} Min.", "hace {n} min", "{n} min fa", "{n} min geleden", "há {n} min", "{n} min temu"],
    "il y a {n} h": ["{n} h ago", "vor {n} Std.", "hace {n} h", "{n} h fa", "{n} u geleden", "há {n} h", "{n} godz. temu"],
    "il y a {n} j": ["{n} d ago", "vor {n} T.", "hace {n} d", "{n} g fa", "{n} d geleden", "há {n} d", "{n} dni temu"],
    "Arrêt": ["Off", "Aus", "Apagado", "Spento", "Uit", "Desligado", "Wył."],
    "Éco": ["Eco", "Eco", "Eco", "Eco", "Eco", "Eco", "Eko"],
    "Confort": ["Comfort", "Komfort", "Confort", "Comfort", "Comfort", "Conforto", "Komfort"],
    "Confort −1°": ["Comfort −1°", "Komfort −1°", "Confort −1°", "Comfort −1°", "Comfort −1°", "Conforto −1°", "Komfort −1°"],
    "Confort −2°": ["Comfort −2°", "Komfort −2°", "Confort −2°", "Comfort −2°", "Comfort −2°", "Conforto −2°", "Komfort −2°"],
    "Conf. −1": ["Comf. −1", "Komf. −1", "Conf. −1", "Comf. −1", "Comf. −1", "Conf. −1", "Komf. −1"],
    "Conf. −2": ["Comf. −2", "Komf. −2", "Conf. −2", "Comf. −2", "Comf. −2", "Conf. −2", "Komf. −2"],
    "Hors-gel": ["Frost protection", "Frostschutz", "Antihielo", "Antigelo", "Vorstbeveiliging", "Antigelo", "Ochrona przed mrozem"],
    "H-gel": ["Frost", "Frost", "Antihielo", "Antigelo", "Vorst", "Antigelo", "Mróz"],
    "Choisis l'entité du radiateur (select fil pilote ou climate).": ["Choose the radiator entity (pilot wire select or climate).", "Wähle die Heizkörper-Entität (Steuerdraht-Select oder Climate).", "Elige la entidad del radiador (select de hilo piloto o climate).", "Scegli l'entità del radiatore (select filo pilota o climate).", "Kies de radiator-entiteit (stuurdraad-select of climate).", "Escolha a entidade do radiador (select de fio piloto ou climate).", "Wybierz encję grzejnika (select przewodu sterującego lub climate)."],
    "Radiateur indisponible": ["Radiator unavailable", "Heizkörper nicht verfügbar", "Radiador no disponible", "Radiatore non disponibile", "Radiator niet beschikbaar", "Radiador indisponível", "Grzejnik niedostępny"],
    " · en attente": [" · idle", " · im Leerlauf", " · en espera", " · in attesa", " · in rust", " · em espera", " · w oczekiwaniu"],
    "Puissance": ["Power", "Leistung", "Potencia", "Potenza", "Vermogen", "Potência", "Moc"],
    "Pièce": ["Room", "Raum", "Habitación", "Stanza", "Ruimte", "Divisão", "Pokój"],
    "Carte": ["Card", "Karte", "Tarjeta", "Scheda", "Kaart", "Cartão", "Karta"],
    "Compacte (1 ligne)": ["Compact (1 row)", "Kompakt (1 Zeile)", "Compacta (1 línea)", "Compatta (1 riga)", "Compact (1 regel)", "Compacto (1 linha)", "Kompaktowa (1 wiersz)"],
    "Capteurs (détectés automatiquement si vide)": ["Sensors (detected automatically if empty)", "Sensoren (automatisch erkannt, wenn leer)", "Sensores (detectados automáticamente si está vacío)", "Sensori (rilevati automaticamente se vuoti)", "Sensoren (automatisch gedetecteerd indien leeg)", "Sensores (detetados automaticamente se vazio)", "Czujniki (wykrywane automatycznie, jeśli puste)"],
    "Radiateur (select fil pilote ou climate)": ["Radiator (pilot wire select or climate)", "Heizkörper (Steuerdraht-Select oder Climate)", "Radiador (select de hilo piloto o climate)", "Radiatore (select filo pilota o climate)", "Radiator (stuurdraad-select of climate)", "Radiador (select de fio piloto ou climate)", "Grzejnik (select przewodu sterującego lub climate)"],
    "Mise en page": ["Layout", "Layout", "Diseño", "Layout", "Indeling", "Disposição", "Układ"],
    "Énergie du jour": ["Today's energy", "Energie heute", "Energía del día", "Energia di oggi", "Energie vandaag", "Energia do dia", "Energia dziś"],
    "Température pièce": ["Room temperature", "Raumtemperatur", "Temperatura de la habitación", "Temperatura stanza", "Kamertemperatuur", "Temperatura da divisão", "Temperatura w pokoju"],
    "Capteur de puissance": ["Power sensor", "Leistungssensor", "Sensor de potencia", "Sensore di potenza", "Vermogenssensor", "Sensor de potência", "Czujnik mocy"],
    "Capteur d'énergie": ["Energy sensor", "Energiesensor", "Sensor de energía", "Sensore di energia", "Energiesensor", "Sensor de energia", "Czujnik energii"],
    "Capteur de température": ["Temperature sensor", "Temperatursensor", "Sensor de temperatura", "Sensore di temperatura", "Temperatuursensor", "Sensor de temperatura", "Czujnik temperatury"],
    "Arrêt programmé": ["Off timer", "Abschalt-Timer", "Apagado programado", "Spegnimento programmato", "Uitschakeltimer", "Desligar programado", "Wyłącznik czasowy"],
    "Arrêter dans": ["Turn off in", "Ausschalten in", "Apagar en", "Spegni tra", "Uitschakelen over", "Desligar em", "Wyłącz za"],
    "Démarrer": ["Start", "Starten", "Iniciar", "Avvia", "Starten", "Iniciar", "Start"],
    "Arrêt à {t}": ["Off at {t}", "Aus um {t}", "Apagado a las {t}", "Spegnimento alle {t}", "Uit om {t}", "Desliga às {t}", "Wyłączenie o {t}"],
    "En pause": ["Paused", "Pausiert", "En pausa", "In pausa", "Gepauzeerd", "Em pausa", "Wstrzymany"],
    "Pause": ["Pause", "Pause", "Pausa", "Pausa", "Pauze", "Pausa", "Pauza"],
    "Reprendre": ["Resume", "Fortsetzen", "Reanudar", "Riprendi", "Hervatten", "Retomar", "Wznów"],
    "Le radiateur est à l'arrêt : il passera en {m} pendant le minuteur.": ["The radiator is off: it will switch to {m} while the timer runs.", "Der Heizkörper ist aus: Er wechselt während des Timers auf {m}.", "El radiador está apagado: pasará a {m} mientras dure el temporizador.", "Il radiatore è spento: passerà a {m} per la durata del timer.", "De radiator staat uit: hij schakelt naar {m} zolang de timer loopt.", "O radiador está desligado: passará a {m} enquanto o temporizador corre.", "Grzejnik jest wyłączony: na czas timera przełączy się na {m}."],
    "L'arrêt automatique n'est pas installé : à 0, rien ne s'arrêtera.": ["The automatic turn-off is not installed: nothing will turn off at 0.", "Die automatische Abschaltung ist nicht eingerichtet: Bei 0 wird nichts ausgeschaltet.", "El apagado automático no está instalado: al llegar a 0 no se apagará nada.", "Lo spegnimento automatico non è installato: a 0 non si spegnerà nulla.", "De automatische uitschakeling is niet geïnstalleerd: bij 0 wordt niets uitgeschakeld.", "O desligar automático não está instalado: ao chegar a 0 nada será desligado.", "Automatyczne wyłączanie nie jest zainstalowane: po dojściu do 0 nic się nie wyłączy."],
    "Installer": ["Install", "Einrichten", "Instalar", "Installa", "Installeren", "Instalar", "Zainstaluj"],
    "Un administrateur doit ouvrir ce menu une fois pour l'installer.": ["An administrator must open this menu once to install it.", "Ein Administrator muss dieses Menü einmal öffnen, um sie einzurichten.", "Un administrador debe abrir este menú una vez para instalarlo.", "Un amministratore deve aprire questo menu una volta per installarlo.", "Een beheerder moet dit menu één keer openen om het te installeren.", "Um administrador tem de abrir este menu uma vez para o instalar.", "Administrator musi raz otworzyć to menu, aby je zainstalować."],
    "Installation impossible : {e}": ["Could not install: {e}", "Einrichtung nicht möglich: {e}", "No se pudo instalar: {e}", "Installazione impossibile: {e}", "Installeren mislukt: {e}", "Não foi possível instalar: {e}", "Nie można zainstalować: {e}"],
    "Minuteur d'arrêt (entité timer)": ["Off timer (timer entity)", "Abschalt-Timer (Timer-Entität)", "Temporizador de apagado (entidad timer)", "Timer di spegnimento (entità timer)", "Uitschakeltimer (timer-entiteit)", "Temporizador para desligar (entidade timer)", "Wyłącznik czasowy (encja timer)"],
    "Mode du minuteur si le radiateur est à l'arrêt": ["Timer mode if the radiator is off", "Timer-Modus, wenn der Heizkörper aus ist", "Modo del temporizador si el radiador está apagado", "Modalità del timer se il radiatore è spento", "Timermodus als de radiator uit staat", "Modo do temporizador se o radiador estiver desligado", "Tryb timera, gdy grzejnik jest wyłączony"],
    "Créer le minuteur et l'arrêt automatique": ["Create the timer and the automatic turn-off", "Timer und automatische Abschaltung erstellen", "Crear el temporizador y el apagado automático", "Crea il timer e lo spegnimento automatico", "Timer en automatische uitschakeling maken", "Criar o temporizador e o desligar automático", "Utwórz timer i automatyczne wyłączanie"],
    "Arrêt automatique installé ✓": ["Automatic turn-off installed ✓", "Automatische Abschaltung eingerichtet ✓", "Apagado automático instalado ✓", "Spegnimento automatico installato ✓", "Automatische uitschakeling geïnstalleerd ✓", "Desligar automático instalado ✓", "Automatyczne wyłączanie zainstalowane ✓"],
    "Option : un bouton chronomètre sur la carte pour chauffer pendant une durée choisie puis arrêter le radiateur, avec le décompte.": ["Option: a stopwatch button on the card to heat for a chosen time and then turn the radiator off, with a countdown.", "Option: eine Stoppuhr-Taste auf der Karte, um für eine gewählte Dauer zu heizen und den Heizkörper danach auszuschalten, mit Countdown.", "Opción: un botón de cronómetro en la tarjeta para calentar durante el tiempo elegido y luego apagar el radiador, con cuenta atrás.", "Opzione: un pulsante cronometro sulla scheda per riscaldare per il tempo scelto e poi spegnere il radiatore, con conto alla rovescia.", "Optie: een stopwatchknop op de kaart om een gekozen tijd te verwarmen en de radiator daarna uit te schakelen, met aftelling.", "Opção: um botão de cronómetro no cartão para aquecer durante o tempo escolhido e depois desligar o radiador, com contagem decrescente.", "Opcja: przycisk stopera na karcie, aby grzać przez wybrany czas, a potem wyłączyć grzejnik, z odliczaniem."],
    "Historique de la température": ["Temperature history", "Temperaturverlauf", "Historial de temperatura", "Storico della temperatura", "Temperatuurgeschiedenis", "Histórico da temperatura", "Historia temperatury"],
    "Température de la pièce": ["Room temperature", "Raumtemperatur", "Temperatura de la habitación", "Temperatura della stanza", "Kamertemperatuur", "Temperatura da divisão", "Temperatura w pokoju"],
    "{n} h": ["{n} h", "{n} h", "{n} h", "{n} h", "{n} u", "{n} h", "{n} godz."],
    "{n} j": ["{n} d", "{n} T.", "{n} d", "{n} g", "{n} d", "{n} d", "{n} dni"],
    "{n}h": ["{n}:00", "{n}:00", "{n}:00", "{n}:00", "{n}:00", "{n}:00", "{n}:00"],
    "Actuelle": ["Current", "Aktuell", "Actual", "Attuale", "Huidig", "Atual", "Obecna"],
    "Min": ["Min", "Min", "Mín", "Min", "Min", "Mín", "Min"],
    "Max": ["Max", "Max", "Máx", "Max", "Max", "Máx", "Maks"],
    "Moyenne": ["Average", "Mittel", "Media", "Media", "Gemiddeld", "Média", "Średnia"],
    "En chauffe": ["Heating", "Heizt", "Calentando", "In riscaldamento", "Verwarmt", "A aquecer", "Grzeje"],
    "Consigne": ["Setpoint", "Sollwert", "Consigna", "Setpoint", "Instelwaarde", "Setpoint", "Nastawa"],
    "Consigne {v}°": ["Setpoint {v}°", "Sollwert {v}°", "Consigna {v}°", "Setpoint {v}°", "Instelwaarde {v}°", "Setpoint {v}°", "Nastawa {v}°"],
    "Température": ["Temperature", "Temperatur", "Temperatura", "Temperatura", "Temperatuur", "Temperatura", "Temperatura"],
    "Toucher sur la température": ["Tap on the temperature", "Tippen auf die Temperatur", "Toque en la temperatura", "Tocco sulla temperatura", "Tik op de temperatuur", "Toque na temperatura", "Dotknięcie temperatury"],
    "Fenêtre HOLM (historique)": ["HOLM window (history)", "HOLM-Fenster (Verlauf)", "Ventana HOLM (historial)", "Finestra HOLM (storico)", "HOLM-venster (geschiedenis)", "Janela HOLM (histórico)", "Okno HOLM (historia)"],
    "Historique Home Assistant": ["Home Assistant history", "Home-Assistant-Verlauf", "Historial de Home Assistant", "Storico di Home Assistant", "Home Assistant-geschiedenis", "Histórico do Home Assistant", "Historia Home Assistant"],
    "Durée du graphique par défaut": ["Default graph duration", "Standarddauer des Diagramms", "Duración del gráfico por defecto", "Durata predefinita del grafico", "Standaardduur van de grafiek", "Duração padrão do gráfico", "Domyślny zakres wykresu"],
    "HOLM Radiateur": ["HOLM Radiator", "HOLM Heizkörper", "HOLM Radiador", "HOLM Radiatore", "HOLM Radiator", "HOLM Radiador", "HOLM Grzejnik"],
    "Radiateur électrique fil pilote : ambiance animée selon le mode (Confort, Éco, Hors-gel, Arrêt), puissance et énergie du jour.": ["Pilot-wire electric radiator: animated look by mode (Comfort, Eco, Frost protection, Off), power and today's energy.", "Elektroheizkörper mit Steuerdraht: animierte Darstellung je nach Modus (Komfort, Eco, Frostschutz, Aus), Leistung und Energie des Tages.", "Radiador eléctrico de hilo piloto: ambiente animado según el modo (Confort, Eco, Antihielo, Apagado), potencia y energía del día.", "Radiatore elettrico a filo pilota: atmosfera animata secondo la modalità (Comfort, Eco, Antigelo, Spento), potenza ed energia del giorno.", "Elektrische radiator met stuurdraad: geanimeerde sfeer per modus (Comfort, Eco, Vorstbeveiliging, Uit), vermogen en energie van vandaag.", "Radiador elétrico de fio piloto: ambiente animado conforme o modo (Conforto, Eco, Antigelo, Desligado), potência e energia do dia.", "Grzejnik elektryczny z przewodem sterującym: animacja zależna od trybu (Komfort, Eko, Ochrona przed mrozem, Wył.), moc i dzisiejsza energia."]
  };
  let LANG = "fr", NUMLOC = "fr-FR";
  const langOf = (hass, c) => { const l = String((c && c.language) || (hass && ((hass.locale && hass.locale.language) || hass.language)) || navigator.language || "en").toLowerCase().split(/[-_]/)[0]; return l === "fr" || HOLM_LANGS.includes(l) ? l : "en"; };
  const setLang = (hass, c) => { LANG = langOf(hass, c); const p = hass && hass.locale && hass.locale.language; NUMLOC = !(c && c.language) && p && p.toLowerCase().startsWith(LANG) ? p : LOCALES[LANG]; return LANG; };
  const _ = (s, v) => { let o = LANG === "fr" ? s : ((I18N[s] && I18N[s][HOLM_LANGS.indexOf(LANG)]) || s); if (v) for (const k in v) o = o.split("{" + k + "}").join(v[k]); return o; };
  // champ « Langue » pour les éditeurs visuels (ha-form)
  const langField = () => ({ name: "language", selector: { select: { mode: "dropdown", options: [{ value: "", label: _("Automatique (profil)") }, ...Object.entries(LANG_NAMES).map(([value, label]) => ({ value, label }))] } } });
  // traduit les titres de sections et les libellés d'options d'un schéma ha-form (écrits en français)
  const locSchema = (sc) => (sc || []).map((x) => { const o = { ...x }; if (o.title) o.title = _(o.title); if (o.schema) o.schema = locSchema(o.schema);
    if (o.selector && o.selector.select && o.name !== "language") o.selector = { ...o.selector, select: { ...o.selector.select, options: (o.selector.select.options || []).map((op) => (typeof op === "string" ? op : { ...op, label: _(op.label) })) } };
    if (o.name === "language" && o.selector && o.selector.select) o.selector = { ...o.selector, select: { ...o.selector.select, options: o.selector.select.options.map((op) => (op.value ? op : { ...op, label: _("Automatique (profil)") })) } };
    return o; });
  const MODES = {
    off: { icon: "mdi:power", rgb: "150,160,178", label: _("Arrêt"), short: _("Arrêt") },
    eco: { icon: "mdi:leaf", rgb: "62,207,142", label: _("Éco"), short: _("Éco") },
    comfort: { icon: "mdi:fire", rgb: "255,122,40", label: _("Confort"), short: _("Confort") },
    comfort1: { icon: "mdi:fire", rgb: "255,160,60", label: _("Confort −1°"), short: _("Conf. −1") },
    comfort2: { icon: "mdi:fire", rgb: "255,190,90", label: _("Confort −2°"), short: _("Conf. −2") },
    frost: { icon: "mdi:snowflake-thermometer", rgb: "110,200,255", label: _("Hors-gel"), short: _("H-gel") },
  };
  const MAIN = ["off", "frost", "eco", "comfort2", "comfort1", "comfort"];
  const COMFORTS = ["comfort", "comfort1", "comfort2"];
  const FIN_GRAD = {
    off: ["#3a4150", "#2a303c"],
    eco: ["#8ef0c0", "#22a86e"],
    comfort: ["#ffd08a", "#ff5a1f"],
    comfort1: ["#ffdc9c", "#ff8a2e"],
    comfort2: ["#ffe6b0", "#ffac48"],
    frost: ["#e2f6ff", "#5aa8ff"],
  };
  const norm = (o) => {
    const s = String(o || "").toLowerCase().replace(/[\s_]/g, "-");
    if (s === "off" || s === "arret" || s === "arrêt" || s === "none") return "off";
    if (s === "comfort-1" || s === "confort-1") return "comfort1";
    if (s === "comfort-2" || s === "confort-2") return "comfort2";
    if (s.startsWith("comfort") || s.startsWith("confort")) return "comfort";
    if (s.startsWith("eco")) return "eco";
    if (s.includes("freeze") || s.includes("frost") || s.includes("gel") || s === "away") return "frost";
    return null;
  };
  const OPT_TTL = 15000;
  const ACTIVE_W = 5;

  const fmtN = (v, d = 0) => Number(v).toLocaleString(NUMLOC, { minimumFractionDigits: d, maximumFractionDigits: d });
  const fmtPower = (w) => (w == null || isNaN(w) ? "–" : w >= 1000 ? `${fmtN(w / 1000, 2)} kW` : `${fmtN(w)} W`);
  const fmtEnergy = (k) => (k == null || isNaN(k) ? "–" : k < 1 ? `${fmtN(k * 1000)} Wh` : `${fmtN(k, k < 10 ? 2 : 1)} kWh`);

  // ---- minuteur d'arrêt ----
  const TIMER_DURATIONS = [15, 30, 60, 120, 240, 480];
  // décompte : 0:42, 12:05, 1:23:45
  const clock = (sec) => { sec = Math.max(0, Math.round(sec)); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), x = sec % 60;
    return h ? `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}` : `${m}:${String(x).padStart(2, "0")}`; };
  const durTxt = (m) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? " " + String(m % 60).padStart(2, "0") : ""}` : `${Math.max(0, Math.round(m))} min`);
  const hms = (sec) => [Math.floor(sec / 3600), Math.floor((sec % 3600) / 60), sec % 60].map((x) => String(x).padStart(2, "0")).join(":");
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tmAutoId = (timer, entity) => `holm_radiator_off_${String(timer || "").split(".")[1] || ""}_${String(entity || "").split(".")[1] || ""}`.slice(0, 120);

  // Radiateur illustré : 7 ailettes + ondes
  const FINS = Array.from({ length: 7 }, (_, i) => {
    const x = 10 + i * 15;
    return `<rect class="fin" x="${x}" y="34" width="11" height="50" rx="5.5"/><rect class="shine" x="${x + 2.5}" y="39" width="2.2" height="40" rx="1.1"/>`;
  }).join("");
  const WAVES = [0, 1, 2, 3].map((i) => {
    const x = 22 + i * 25;
    return `<path class="wave w${i}" d="M${x} 30 q-5 -6 0 -12 q5 -6 0 -12"/>`;
  }).join("");

  class HolmRadiatorCard extends HTMLElement {
    static getConfigElement() {
      return document.createElement("holm-radiator-card-editor");
    }
    static getStubConfig(hass) {
      const e = hass ? Object.keys(hass.states).find((k) => k.startsWith("select.") && (hass.states[k].attributes.options || []).some((o) => norm(o) === "comfort")) : "";
      return { type: "custom:holm-radiator-card", entity: e || "" };
    }
    setConfig(config) {
      if (!config || !config.entity) throw new Error(_("Choisis l'entité du radiateur (select fil pilote ou climate)."));
      this._config = { layout: "card", show_power: true, show_energy: true, show_temperature: true, ...config };
      this._opt = null;
      this._auto = null;
      this._energyToday = null;
      this._energyTs = 0;
      if (!this.shadowRoot) this.attachShadow({ mode: "open" });
      this._built = false;
      if (this._hass) this.hass = this._hass;
    }
    getCardSize() {
      return this._config && this._config.layout === "compact" ? 1 : 4;
    }
    getGridOptions() {
      return this._config && this._config.layout === "compact" ? { columns: 12, min_columns: 6, rows: 1 } : { columns: 6, min_columns: 6, rows: "auto" };
    }
    connectedCallback() {
      if (this._hass && this._built) { this._fetchEnergy(true); this._renderTimer(); }
    }
    disconnectedCallback() {
      if (this._tmTick) { clearInterval(this._tmTick); this._tmTick = null; }
      if (this._pop) this._pop.close();
    }

    set hass(hass) {
      this._hass = hass;
      if (!this._config) return;
      if (setLang(hass, this._config) !== this._lang) { this._lang = LANG; this._built = false; }
      this._so = hass.states[this._config.entity];
      if (!this._auto) this._detect();
      if (this._opt && (this._rawMode() === this._opt.v || Date.now() - this._opt.ts > OPT_TTL)) this._opt = null;
      if (!this._built) this._build();
      this._render();
      this._fetchEnergy(false);
    }

    // ---------- détection automatique ----------
    _detect() {
      const h = this._hass;
      const cfg = this._config;
      const ents = h.entities || {};
      const devs = h.devices || {};
      const me = ents[cfg.entity];
      const dev = me && me.device_id;
      const area = (me && me.area_id) || (dev && devs[dev] && devs[dev].area_id) || null;
      const dc = (id) => (h.states[id] && h.states[id].attributes.device_class) || "";
      const sameDev = dev ? Object.keys(ents).filter((id) => ents[id].device_id === dev && h.states[id]) : [];
      const pick = (list, cls, suffix) => list.find((id) => dc(id) === cls) || list.find((id) => id.endsWith(suffix));
      let temp = null;
      if (area) {
        const inArea = Object.keys(ents).filter((id) => {
          if (!id.startsWith("sensor.") || !h.states[id]) return false;
          const e = ents[id];
          const a = e.area_id || (e.device_id && devs[e.device_id] && devs[e.device_id].area_id);
          return a === area && dc(id) === "temperature" && !/outdoor|exterieur|extérieur|_ext|cpu|battery|batterie/i.test(id + (h.states[id].attributes.friendly_name || ""));
        });
        temp = inArea.find((id) => /temp/i.test(id)) || inArea[0] || null;
      }
      this._auto = {
        power: cfg.power_entity || pick(sameDev, "power", "_power") || null,
        energy: cfg.energy_entity || pick(sameDev, "energy", "_energy") || null,
        temp: cfg.temperature_entity || temp,
      };
    }

    // #2 : toucher sur la température : fenêtre d'historique HOLM (par défaut) ou historique natif de Home Assistant
    _tempTap() {
      const cfg = this._config;
      const sensor = this._auto.temp;
      if (cfg.temperature_tap === "more-info") {
        const id = this._isClimate() && !sensor ? cfg.entity : sensor;
        if (id) this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
        return;
      }
      let dlg = document.querySelector("holm-radiator-graph");
      if (!dlg) { dlg = document.createElement("holm-radiator-graph"); document.body.appendChild(dlg); }
      dlg.open(this._hass, {
        cfg, entity: cfg.entity, climate: this._isClimate(), sensor, power: this._auto.power,
        name: cfg.name || (this._so && this._so.attributes.friendly_name ? this._so.attributes.friendly_name.replace(/ mode$/i, "") : cfg.entity),
        hours: Number(cfg.graph_hours) || 24,
        light: !!(this._hass.themes && this._hass.themes.darkMode === false),
      });
    }

    // ---------- état ----------
    _isClimate() {
      return this._config.entity.startsWith("climate.");
    }
    _options() {
      const a = this._so ? this._so.attributes : {};
      return (this._isClimate() ? a.preset_modes : a.options) || [];
    }
    _rawMode() {
      const so = this._so;
      if (!so) return null;
      if (this._isClimate()) return so.state === "off" ? (this._options().find((o) => norm(o) === "off") || "off") : so.attributes.preset_mode;
      return so.state;
    }
    _mode() {
      return norm(this._opt ? this._opt.v : this._rawMode()) || "off";
    }
    _optionFor(key) {
      return this._options().find((o) => norm(o) === key);
    }
    _setMode(key) {
      const opt = this._optionFor(key);
      const h = this._hass;
      if (!h) return;
      if (!opt && !(key === "off" && this._isClimate())) return;
      this._opt = { v: opt || "off", ts: Date.now() };
      const id = this._config.entity;
      if (this._isClimate()) {
        const so = this._so;
        const modes = so.attributes.hvac_modes || [];
        if (key === "off" && modes.includes("off")) h.callService("climate", "set_hvac_mode", { entity_id: id, hvac_mode: "off" });
        else {
          if (so.state === "off" && modes.includes("heat")) h.callService("climate", "set_hvac_mode", { entity_id: id, hvac_mode: "heat" });
          if (opt) h.callService("climate", "set_preset_mode", { entity_id: id, preset_mode: opt });
        }
      } else {
        h.callService(id.split(".")[0], "select_option", { entity_id: id, option: opt });
      }
      this._render();
    }
    // température de la pièce : celle du thermostat (climate) ou de la sonde détectée / choisie ; null si masquée ou absente
    _roomTemp() {
      const so = this._so, cfg = this._config;
      if (!cfg.show_temperature || !so) return null;
      if (this._isClimate() && so.attributes.current_temperature != null) return so.attributes.current_temperature;
      return this._num(this._auto.temp);
    }
    _num(id) {
      const s = id && this._hass.states[id];
      if (!s || isNaN(parseFloat(s.state))) return null;
      return parseFloat(s.state);
    }
    _power() {
      const id = this._auto.power;
      const v = this._num(id);
      if (v == null) return null;
      const u = this._hass.states[id].attributes.unit_of_measurement;
      return u === "kW" ? v * 1000 : v;
    }
    async _fetchEnergy(force) {
      const id = this._auto && this._auto.energy;
      if (!id || !this._config.show_energy || !this._hass.callWS) return;
      if (!force && Date.now() - this._energyTs < 300000) return;
      this._energyTs = Date.now();
      try {
        const r = await this._hass.callWS({ type: "recorder/statistic_during_period", statistic_id: id, calendar: { period: "day" }, types: ["change"] });
        const u = this._hass.states[id] && this._hass.states[id].attributes.unit_of_measurement;
        let k = r && r.change != null ? Number(r.change) : null;
        if (k != null && u === "Wh") k /= 1000;
        if (k != null && u === "MWh") k *= 1000;
        this._energyToday = k;
        this._render();
      } catch (e) {
        this._energyToday = null;
      }
    }

    // ---------- DOM ----------
    _build() {
      const root = this.shadowRoot;
      root.innerHTML = "";
      const st = document.createElement("style");
      st.textContent = HolmRadiatorCard.css();
      root.appendChild(st);
      const parts = Array.from({ length: 12 }, (_, i) => {
        const x = ((i * 41) % 100);
        return `<i style="left:${x}%;--d:${3.4 + ((i * 13) % 9) / 3}s;--dl:${-((i * 7) % 19) / 3}s;--s:${3 + ((i * 5) % 3)}px;--dx:${((i % 5) - 2) * 7}px"></i>`;
      }).join("");
      const compact = this._config.layout === "compact";
      const card = document.createElement("ha-card");
      card.className = compact ? "compact" : "";
      card.innerHTML = compact
        ? `
        <div class="amb"><div class="glow"></div></div>
        <div class="row">
          <div class="badge" id="head"><ha-icon id="bicon"></ha-icon></div>
          <div class="ttl" id="head2">
            <div class="name" id="name"></div>
            <div class="status"><span class="dot"></span><span id="status"></span></div>
          </div>
          <button class="tmb" id="tmb" title="${_("Arrêt programmé")}"><ha-icon id="tmi" icon="mdi:timer-outline"></ha-icon><span id="tmt"></span></button>
          <button class="hcur" id="hcur" title="${_("Température pièce")}"><ha-icon icon="mdi:home-thermometer-outline"></ha-icon><span id="hcurt"></span></button>
          <div class="modes sm" id="modes"></div>
        </div>
        <div class="na" id="na">${_("Indisponible")}</div>`
        : `
        <div class="amb"><div class="glow"></div><div class="fx">${parts}</div></div>
        <div class="wrap">
          <div class="head" id="head">
            <div class="badge"><ha-icon id="bicon"></ha-icon></div>
            <div class="ttl">
              <div class="name" id="name"></div>
              <div class="status"><span class="dot"></span><span id="status"></span></div>
            </div>
            <button class="tmb" id="tmb" title="${_("Arrêt programmé")}"><ha-icon id="tmi" icon="mdi:timer-outline"></ha-icon><span id="tmt"></span></button>
          </div>
          <div class="main">
            <div class="hero">
              <svg viewBox="0 0 120 92" class="rad">
                <defs><linearGradient id="fg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" id="f0"/><stop offset="1" id="f1"/></linearGradient></defs>
                <g class="waves">${WAVES}</g>
                <rect class="pipe" x="6" y="40" width="108" height="5" rx="2.5"/>
                <rect class="pipe" x="6" y="73" width="108" height="5" rx="2.5"/>
                <g class="fins">${FINS}</g>
                <rect class="foot" x="14" y="84" width="6" height="6" rx="2"/><rect class="foot" x="100" y="84" width="6" height="6" rx="2"/>
              </svg>
              <div class="mlabel" id="mlabel"></div>
            </div>
            <div class="side">
              <div class="stats" id="stats"></div>
              <div class="modes" id="modes"></div>
            </div>
          </div>
        </div>
        <div class="na" id="na">${_("Radiateur indisponible")}</div>`;
      root.appendChild(card);
      this._card = card;
      this.$ = (id) => root.getElementById(id);
      const more = () => this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: this._config.entity }, bubbles: true, composed: true }));
      ["head", "head2"].forEach((id) => this.$(id) && this.$(id).addEventListener("click", more));
      this.$("tmb").addEventListener("click", (e) => { e.stopPropagation(); this._openTimer(); });
      // #1 / #2 : pastille de température (compacte) et tuile « Pièce » (carte) : un toucher ouvre l'historique
      if (this.$("hcur")) this.$("hcur").addEventListener("click", (e) => { e.stopPropagation(); this._tempTap(); });
      if (this.$("stats")) this.$("stats").addEventListener("click", (e) => {
        if (!e.target.closest('[data-k="temp"]')) return;
        e.stopPropagation(); this._tempTap();
      });
      this._built = true;
    }

    _render() {
      const $ = this.$;
      const card = this._card;
      const so = this._so;
      const cfg = this._config;
      $("name").textContent = cfg.name || (so && so.attributes.friendly_name ? so.attributes.friendly_name.replace(/ mode$/i, "") : cfg.entity);
      this._renderTimer();
      if (!so || so.state === "unavailable" || so.state === "unknown") {
        card.classList.add("unavail");
        return;
      }
      card.classList.remove("unavail");
      const mode = this._mode();
      const m = MODES[mode];
      const p = cfg.show_power ? this._power() : null;
      const hasPower = cfg.show_power && this._auto.power && this._hass.states[this._auto.power];
      const active = mode !== "off" && (hasPower && p != null ? p > ACTIVE_W : true);
      card.dataset.mode = mode;
      card.dataset.fx = mode === "off" ? "none" : COMFORTS.includes(mode) ? "heat" : mode;
      card.classList.toggle("active", active);
      card.classList.toggle("on", mode !== "off");
      card.style.setProperty("--m", m.rgb);
      $("bicon").setAttribute("icon", mode === "off" ? (cfg.icon || "mdi:radiator-off") : cfg.icon || "mdi:radiator");

      let status = this._opt ? _(m.label) + "…" : _(m.label);
      if (mode !== "off" && hasPower && p != null) status += p > ACTIVE_W ? ` · ${fmtPower(p)}` : _(" · en attente");
      $("status").textContent = status;

      if (!$("mlabel")) {
        // #1 : même pastille de température que la carte HOLM Climate en compacte
        const tc = this._roomTemp();
        $("hcur").style.display = tc == null ? "none" : "";
        $("hcurt").textContent = tc == null ? "" : `${fmtN(tc, 1)}°`;
        this._renderModes(mode, true);
        return;
      }
      $("mlabel").innerHTML = `<ha-icon icon="${m.icon}"></ha-icon><span>${_(m.label)}</span>`;
      const g = FIN_GRAD[mode];
      $("f0").setAttribute("stop-color", g[1]);
      $("f1").setAttribute("stop-color", g[0]);

      // stats
      const stats = [];
      if (hasPower) stats.push({ icon: "mdi:flash", v: fmtPower(p || 0), t: _("Puissance"), hot: p > ACTIVE_W });
      if (cfg.show_energy && this._auto.energy) stats.push({ icon: "mdi:lightning-bolt-circle", v: fmtEnergy(this._energyToday), t: _("Aujourd'hui") });
      const tv = this._roomTemp();
      if (tv != null) stats.push({ icon: "mdi:home-thermometer-outline", v: `${fmtN(tv, 1)}°`, t: _("Pièce"), k: "temp" });
      const sb = $("stats");
      sb.style.display = stats.length ? "" : "none";
      sb.dataset.n = stats.length;
      sb.innerHTML = stats.map((s) => `<div class="stat${s.hot ? " hot" : ""}${s.k ? " tap" : ""}"${s.k ? ` data-k="${s.k}"` : ""} title="${s.t}"><ha-icon icon="${s.icon}"></ha-icon><b>${s.v}</b><small>${s.t}</small></div>`).join("");

      this._renderModes(mode, false);
    }

    _renderModes(mode, compact) {
      const box = this.$("modes");
      const list = MAIN.filter((k) => k === "off" || this._optionFor(k));
      box.dataset.n = list.length;
      const key = list.join(",") + "|" + mode;
      if (box._key === key) return;
      box._key = key;
      box.innerHTML = "";
      list.forEach((k) => {
        const mm = MODES[k];
        const on = k === mode;
        const b = document.createElement("button");
        b.className = "mode" + (on ? " on" : "") + (k === "comfort1" || k === "comfort2" ? " sub" : "");
        b.style.setProperty("--c", mm.rgb);
        b.title = _(mm.label);
        const tag = compact && (k === "comfort1" || k === "comfort2") ? `<em>${k === "comfort1" ? "−1" : "−2"}</em>` : "";
        b.innerHTML = `<ha-icon icon="${mm.icon}"></ha-icon><span>${_(mm.short)}</span>${tag}`;
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          if (k === mode) return;
          this._setMode(k);
          // arrêt manuel : le minuteur en cours n'a plus de raison d'être
          const tm = k === "off" && this._tmState();
          if (tm && tm.state !== "idle") this._hass.callService("timer", "cancel", { entity_id: this._config.timer_entity });
        });
        box.appendChild(b);
      });
    }

    // ---------- minuteur d'arrêt : une entité timer de Home Assistant ; à la fin, une automatisation arrête le radiateur ----------
    _tmState() {
      const id = this._config.timer_entity, st = id && this._hass && this._hass.states[id];
      if (!st) return null;
      const a = st.attributes || {};
      const sec = (v) => { const p = String(v || "").split(":").map(Number); return p.length === 3 && p.every((x) => !isNaN(x)) ? (p[0] * 3600 + p[1] * 60 + p[2]) : 0; };
      if (st.state === "active" && a.finishes_at) {
        const end = new Date(a.finishes_at).getTime();
        return { state: "active", left: Math.max(0, Math.round((end - Date.now()) / 1000)), end };
      }
      if (st.state === "paused") return { state: "paused", left: sec(a.remaining) };
      return { state: "idle", left: 0 };
    }
    // l'automatisation d'arrêt existe-t-elle ? (son « id » est l'identifiant donné à la création)
    _tmAutoEntity() {
      if (!this._config.timer_entity || !this._hass) return null;
      const id = tmAutoId(this._config.timer_entity, this._config.entity);
      return Object.keys(this._hass.states).find((e) => e.startsWith("automation.") && this._hass.states[e].attributes.id === id) || null;
    }
    // mode pris au démarrage si le radiateur est à l'arrêt
    _tmHeatMode() {
      return [this._config.timer_mode, "comfort", "comfort1", "comfort2", "eco"].find((k) => k && k !== "off" && MODES[k] && this._optionFor(k)) || null;
    }
    _tmStart(min) {
      const h = this._hass, id = this._config.timer_entity;
      if (this._mode() === "off") {
        const k = this._tmHeatMode();
        if (k) this._setMode(k);
        else if (this._isClimate()) h.callService("climate", "turn_on", { entity_id: this._config.entity });
      }
      h.callService("timer", "start", { entity_id: id, duration: hms(min * 60) });
    }
    _tmAdd(sec) {
      // « timer.change » ne peut pas dépasser la durée de départ : on relance avec le temps restant + 15 min
      const h = this._hass, id = this._config.timer_entity, t = this._tmState();
      if (!t || t.state === "idle") return;
      h.callService("timer", "start", { entity_id: id, duration: hms(t.left + sec) });
      if (t.state === "paused") setTimeout(() => h.callService("timer", "pause", { entity_id: id }), 400);   // en pause : il le reste
    }
    _renderTimer() {
      const b = this.$ && this.$("tmb");
      if (!b) return;
      const tm = this._config.timer_entity ? this._tmState() : null;
      b.style.display = this._config.timer_entity ? "" : "none";
      const on = !!tm && tm.state !== "idle";
      b.classList.toggle("on", on);
      b.classList.toggle("paused", !!tm && tm.state === "paused");
      this.$("tmi").setAttribute("icon", tm && tm.state === "paused" ? "mdi:timer-pause-outline" : "mdi:timer-outline");
      this.$("tmt").textContent = on ? clock(tm.left) : "";
      if (this._pop) this._pop.refresh();
      // décompte à la seconde (le texte seulement, pas toute la carte)
      if (tm && tm.state === "active" && this.isConnected) {
        if (!this._tmTick) this._tmTick = setInterval(() => {
          const t = this._tmState();
          if (!t || t.state !== "active") { clearInterval(this._tmTick); this._tmTick = null; return; }
          this.$("tmt").textContent = clock(t.left);
          if (this._pop) this._pop.tick(t.left);
        }, 1000);
      } else if (this._tmTick) { clearInterval(this._tmTick); this._tmTick = null; }
    }
    _openTimer() {
      if (!this._config.timer_entity) return;
      if (!this._pop) { this._pop = document.createElement("holm-radiator-timer"); document.body.appendChild(this._pop); }
      this._pop.open(this);
    }
    // crée (ou remplace) l'automatisation : quand le minuteur arrive à 0, le radiateur s'arrête
    static installTimerAuto(hass, config) {
      const id = config.entity, so = hass.states[id];
      const name = config.name || (so && so.attributes.friendly_name ? so.attributes.friendly_name.replace(/ mode$/i, "") : id);
      const dom = id.split(".")[0];
      let action;
      if (dom === "climate") action = { action: "climate.turn_off", target: { entity_id: id } };
      else {
        const off = ((so && so.attributes.options) || []).find((o) => norm(o) === "off") || "Off";
        action = { action: `${dom}.select_option`, target: { entity_id: id }, data: { option: off } };
      }
      return hass.callApi("POST", `config/automation/config/${tmAutoId(config.timer_entity, id)}`, {
        alias: `HOLM Radiateur — ${_("Arrêt programmé")} ${name}`,
        description: "Créée par la carte HOLM Radiator : arrête le radiateur quand le minuteur arrive à 0.",
        triggers: [{ trigger: "event", event_type: "timer.finished", event_data: { entity_id: config.timer_entity } }],
        conditions: [],
        actions: [action],
        mode: "single",
      });
    }

    static css() {
      return `
      :host { display: block; height: 100%; }
      ha-card {
        display: block; --m: 150,160,178;
        --tx: #e6f2f5;
        --tx2: rgba(220,235,240,.62);
        position: relative; overflow: hidden; height: 100%; box-sizing: border-box;
        container-type: inline-size;
        border-radius: var(--ha-card-border-radius, 20px);
        background: linear-gradient(160deg, rgba(20,28,38,.92), rgba(10,15,22,.96));
        border: 1px solid rgba(var(--m), .18);
        box-shadow: 0 8px 26px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.04);
        color: var(--tx); user-select: none; -webkit-tap-highlight-color: transparent;
        transition: border-color .6s, box-shadow .6s;
      }
      ha-card.active { box-shadow: 0 10px 30px rgba(0,0,0,.35), 0 0 22px -6px rgba(var(--m), .45), inset 0 1px 0 rgba(255,255,255,.05); }
      button { font: inherit; color: inherit; border: 0; background: none; cursor: pointer; padding: 0; -webkit-tap-highlight-color: transparent; }

      /* ambiance */
      .amb { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
      .glow { position: absolute; inset: 0; opacity: .35; transition: opacity .8s; }
      ha-card[data-fx="heat"] .glow { background: radial-gradient(130% 75% at 50% 110%, rgba(var(--m),.55), rgba(var(--m),.14) 55%, transparent 78%); }
      ha-card[data-fx="eco"] .glow { background: radial-gradient(120% 70% at 50% 105%, rgba(62,207,142,.4), rgba(62,207,142,.08) 55%, transparent 75%); }
      ha-card[data-fx="frost"] .glow { background: radial-gradient(120% 70% at 50% -10%, rgba(120,205,255,.45), rgba(90,160,255,.1) 55%, transparent 75%); }
      ha-card.active .glow { opacity: .85; animation: breathe 5s ease-in-out infinite; }
      ha-card.active[data-fx="eco"] .glow { animation-duration: 8s; }
      @keyframes breathe { 50% { opacity: .55; } }
      .fx { position: absolute; inset: 0; opacity: 0; transition: opacity 1s; }
      ha-card.active .fx { opacity: 1; }
      .fx i { position: absolute; width: var(--s); height: var(--s); border-radius: 50%; opacity: 0; }
      ha-card.active[data-fx="heat"] .fx i { bottom: -8px; background: radial-gradient(circle, #ffe0a0, rgb(var(--m)) 60%, transparent 70%); box-shadow: 0 0 6px 1px rgba(var(--m),.7); animation: rise var(--d) ease-in var(--dl) infinite; }
      ha-card.active[data-fx="eco"] .fx i { bottom: -8px; background: radial-gradient(circle, #d6ffe9, #3ecf8e 60%, transparent 72%); animation: rise calc(var(--d) * 2) ease-in-out var(--dl) infinite; }
      ha-card.active[data-fx="eco"] .fx i:nth-child(2n) { display: none; }
      ha-card.active[data-fx="frost"] .fx i { top: -8px; background: radial-gradient(circle, #fff, #bfe9ff 55%, transparent 72%); box-shadow: 0 0 5px rgba(170,225,255,.8); animation: fall calc(var(--d) * 1.6) linear var(--dl) infinite; }
      @keyframes rise { 0% { transform: translate(0,0) scale(1); opacity: 0; } 12% { opacity: .9; } 100% { transform: translate(var(--dx), -280px) scale(.3); opacity: 0; } }
      @keyframes fall { 0% { transform: translate(0,0); opacity: 0; } 12% { opacity: .85; } 50% { transform: translate(var(--dx), 160px); } 100% { transform: translate(calc(var(--dx) * -1), 320px); opacity: 0; } }
      @media (prefers-reduced-motion: reduce) { .fx { display: none; } .glow, .wave, .fin, .badge ha-icon, .tmb ha-icon { animation: none !important; } }

      /* entête */
      .wrap { position: relative; padding: 12px; display: flex; flex-direction: column; gap: 8px; height: 100%; box-sizing: border-box; }
      .head { display: flex; align-items: center; gap: 9px; min-width: 0; cursor: pointer; }
      .badge { flex: 0 0 34px; width: 34px; height: 34px; border-radius: 11px; display: grid; place-items: center; background: rgba(var(--m), .16); color: rgb(var(--m)); box-shadow: inset 0 0 0 1px rgba(var(--m), .25); transition: background .5s, color .5s; cursor: pointer; }
      .badge ha-icon { --mdc-icon-size: 20px; }
      ha-card.active[data-fx="heat"] .badge ha-icon { animation: warm 2.4s ease-in-out infinite; }
      @keyframes warm { 50% { filter: drop-shadow(0 0 6px rgba(var(--m), .95)); transform: translateY(-1px); } }
      .ttl { min-width: 0; flex: 1; cursor: pointer; }
      .name { font-size: 14px; font-weight: 700; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .status { display: flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--tx2); margin-top: 2px; white-space: nowrap; overflow: hidden; }
      .status span:last-child { overflow: hidden; text-overflow: ellipsis; }
      .dot { flex: 0 0 6px; width: 6px; height: 6px; border-radius: 50%; background: rgba(var(--m), .7); }
      ha-card.active .dot { background: rgb(var(--m)); box-shadow: 0 0 6px rgb(var(--m)); animation: pulse 1.8s ease-in-out infinite; }
      @keyframes pulse { 50% { opacity: .35; } }

      /* minuteur d'arrêt : chronomètre dans l'entête, décompte quand il tourne */
      .tmb { flex: 0 0 auto; display: inline-flex; align-items: center; gap: 4px; height: 30px; min-width: 30px; padding: 0 7px; border-radius: 10px; justify-content: center;
        color: var(--tx2); background: rgba(255,255,255,.06); box-shadow: inset 0 0 0 1px rgba(255,255,255,.08); font-size: 12.5px; font-weight: 700; font-variant-numeric: tabular-nums; }
      .tmb ha-icon { --mdc-icon-size: 17px; }
      .tmb span:empty { display: none; }
      .tmb.on { color: rgb(var(--m)); background: rgba(var(--m), .16); box-shadow: inset 0 0 0 1px rgba(var(--m), .4); }
      .tmb.on ha-icon { animation: pulse 2s ease-in-out infinite; }
      .tmb.paused { color: var(--tx2); background: rgba(255,255,255,.08); box-shadow: inset 0 0 0 1px rgba(255,255,255,.18); }
      .tmb.paused ha-icon { animation: none; }
      ha-card[data-mode="off"] .tmb.on { color: #fff; }

      /* héros radiateur */
      .main { display: flex; flex-direction: column; gap: 10px; flex: 1; }
      .hero { display: flex; flex-direction: column; align-items: center; gap: 2px; }
      .rad { width: 100%; max-width: 150px; height: auto; overflow: visible; }
      .pipe, .foot { fill: rgba(255,255,255,.12); }
      ha-card.on .pipe { fill: rgba(var(--m), .35); }
      .fin { fill: url(#fg); stroke: rgba(255,255,255,.08); stroke-width: .6; transition: filter .6s; }
      ha-card.active .fin { filter: drop-shadow(0 0 4px rgba(var(--m), .7)); animation: finglow 3s ease-in-out infinite; }
      ha-card.active[data-fx="eco"] .fin { animation-duration: 6s; }
      @keyframes finglow { 50% { filter: drop-shadow(0 0 7px rgba(var(--m), .9)); } }
      .shine { fill: rgba(255,255,255,.18); }
      ha-card[data-mode="off"] .shine { fill: rgba(255,255,255,.06); }
      .wave { fill: none; stroke: rgba(var(--m), .85); stroke-width: 2.2; stroke-linecap: round; opacity: 0; transform-box: fill-box; }
      ha-card.active[data-fx="heat"] .wave { animation: waveup 2.6s ease-in-out infinite; }
      ha-card.active[data-fx="eco"] .wave { animation: waveup 5s ease-in-out infinite; stroke-width: 1.6; }
      ha-card.active[data-fx="frost"] .wave { stroke: rgba(190,230,255,.8); stroke-dasharray: 2 4; animation: waveup 6s ease-in-out infinite; }
      .w1 { animation-delay: -.7s !important; } .w2 { animation-delay: -1.4s !important; } .w3 { animation-delay: -2s !important; }
      @keyframes waveup { 0% { opacity: 0; transform: translateY(6px); } 35% { opacity: .95; } 100% { opacity: 0; transform: translateY(-10px); } }
      .mlabel { display: inline-flex; align-items: center; gap: 5px; font-size: 15px; font-weight: 700; color: rgb(var(--m)); transition: color .5s; }
      .mlabel ha-icon { --mdc-icon-size: 17px; }
      ha-card[data-mode="off"] .mlabel { color: var(--tx2); }

      /* stats */
      .side { display: flex; flex-direction: column; gap: 8px; }
      .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); gap: 4px; }
      .stat { min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 1px; padding: 5px 2px; border-radius: 10px; background: rgba(255,255,255,.05); }
      .stat ha-icon { --mdc-icon-size: 14px; color: var(--tx2); }
      .stat b { font-size: 12.5px; font-weight: 700; white-space: nowrap; font-variant-numeric: tabular-nums; }
      .stat small { font-size: 9.5px; color: var(--tx2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
      .stat.hot ha-icon, .stat.hot b { color: rgb(var(--m)); }
      .stat.tap { cursor: pointer; transition: background .15s; } .stat.tap:hover { background: rgba(255,255,255,.1); }

      /* modes */
      .modes { display: flex; gap: 4px; padding: 3px; border-radius: 14px; background: rgba(0,0,0,.28); box-shadow: inset 0 0 0 1px rgba(255,255,255,.06); }
      ha-card:not(.compact) .modes { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 3px; }
      .mode { position: relative; flex: 1 1 0; min-width: 0; height: 36px; border-radius: 11px; display: flex; align-items: center; justify-content: center; gap: 6px; color: var(--tx2); transition: background .3s, color .3s, box-shadow .3s; }
      ha-card:not(.compact) .mode { flex-direction: column; gap: 1px; height: 46px; }
      .mode ha-icon { --mdc-icon-size: 19px; flex: 0 0 auto; }
      .mode.sub ha-icon { --mdc-icon-size: 16px; opacity: .85; }
      .mode span { display: none; font-size: 12.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      ha-card:not(.compact) .mode span { display: block; font-size: 10.5px; font-weight: 700; max-width: 100%; }
      .mode em { position: absolute; top: -5px; right: -3px; font-style: normal; font-size: 9.5px; font-weight: 800; padding: 1px 4px; border-radius: 6px; background: #fff; color: rgb(var(--c)); box-shadow: 0 1px 4px rgba(0,0,0,.4); }
      .mode.on { color: #fff; background: linear-gradient(180deg, rgba(var(--c), .95), rgba(var(--c), .7)); box-shadow: 0 3px 12px -2px rgba(var(--c), .6); }
      .mode:not(.on):hover { background: rgba(255,255,255,.06); color: rgb(var(--c)); }

      .na { display: none; position: absolute; inset: 0; place-items: center; background: rgba(8,12,18,.8); color: var(--tx2); font-size: 13px; }
      ha-card.unavail .na { display: grid; }

      /* compact : une ligne */
      ha-card.compact .row { position: relative; display: flex; align-items: center; gap: 9px; padding: 8px 8px 8px 10px; }
      ha-card.compact .glow { background: linear-gradient(90deg, rgba(var(--m), .28), transparent 60%) !important; }
      ha-card.compact[data-mode="off"] .glow { background: none !important; }
      .modes.sm { flex: 0 0 auto; padding: 2px; border-radius: 12px; gap: 2px; }
      .modes.sm .mode { flex: 0 0 30px; width: 30px; height: 32px; border-radius: 10px; }
      .modes.sm .mode ha-icon { --mdc-icon-size: 18px; }
      .modes.sm .mode em { font-size: 8.5px; top: -4px; right: -4px; }
      /* #1 : pastille de température, identique à celle de HOLM Climate Card en compacte */
      .hcur { display: inline-flex; align-items: center; gap: 3px; flex: 0 0 auto; height: 30px; padding: 0 8px; border-radius: 10px; font-size: 15px; font-weight: 700;
        font-variant-numeric: tabular-nums; color: var(--tx); background: rgba(255,255,255,.06); box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); transition: background .2s, color .2s; }
      .hcur ha-icon { --mdc-icon-size: 16px; color: var(--tx2); }
      .hcur:hover { background: rgba(255,255,255,.08); }

      @container (max-width: 200px) {
        .wrap { padding: 10px 9px; }
        .badge { flex-basis: 30px; width: 30px; height: 30px; border-radius: 10px; }
        .badge ha-icon { --mdc-icon-size: 18px; }
        .name { font-size: 13px; } .status { font-size: 11px; }
        .stats[data-n="3"] .stat small { display: none; }
        .stat b { font-size: 11.5px; }
        .modes .mode ha-icon { --mdc-icon-size: 18px; }
      }
      @container (max-width: 419px) {
        ha-card.compact .row { flex-wrap: wrap; row-gap: 8px; padding: 9px 10px 10px; }
        ha-card.compact .ttl { flex: 1 1 0; }
        .modes.sm { flex: 1 1 100%; }
        .modes.sm .mode { flex: 1 1 0; width: auto; }
      }
      @container (max-width: 329px) {
        ha-card:not(.compact) .modes { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      }
      @container (min-width: 420px) {
        .main { flex-direction: row; align-items: center; gap: 16px; }
        .hero { flex: 0 0 170px; }
        .rad { max-width: 170px; }
        .side { flex: 1; min-width: 0; gap: 10px; }
        ha-card:not(.compact) .mode { height: 50px; }
        .stat { padding: 7px 4px; } .stat b { font-size: 14px; }
      }`;
    }
  }

  // ---------- fenêtre du minuteur (posée sur la page, pour tenir aussi avec la carte compacte) ----------
  class HolmRadiatorTimer extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._esc = (e) => { if (e.key === "Escape") this.close(); };
    }
    open(card) {
      this._card = card;
      this._err = null;
      this._key = null;
      document.addEventListener("keydown", this._esc);
      this.refresh();
    }
    close() {
      document.removeEventListener("keydown", this._esc);
      if (this._card) this._card._pop = null;
      this._card = null;
      this.remove();
    }
    tick(left) {
      const b = this.shadowRoot.getElementById("big");
      if (b) b.textContent = clock(left);
    }
    refresh() {
      const c = this._card;
      if (!c || !c._hass) return;
      const cfg = c._config, h = c._hass;
      const tm = c._tmState() || { state: "idle", left: 0 };
      const durs = (Array.isArray(cfg.timer_durations) && cfg.timer_durations.length ? cfg.timer_durations : TIMER_DURATIONS).map(Number).filter((m) => m > 0);
      if (!durs.includes(this._pick)) this._pick = durs.includes(60) ? 60 : durs[0];
      const admin = !!(h.user && h.user.is_admin);
      const auto = !!c._tmAutoEntity();
      const mode = c._mode();
      const key = [LANG, tm.state, tm.state === "active" ? tm.end : tm.left, this._pick, admin, auto, mode, this._err, this._busy, Math.floor(Date.now() / 60000)].join("|");
      if (key === this._key) return;
      this._key = key;
      const hk = tm.state === "idle" && mode === "off" ? c._tmHeatMode() : null;
      const m = MODES[hk || mode] || MODES.off;   // à l'arrêt : la couleur du mode qui sera pris
      const hhmm = (ms) => new Date(ms).toLocaleTimeString(NUMLOC, { hour: "2-digit", minute: "2-digit" });
      const warn = auto ? "" : `<div class="w"><ha-icon icon="mdi:alert-outline"></ha-icon><span>${esc(_("L'arrêt automatique n'est pas installé : à 0, rien ne s'arrêtera."))} ${admin ? "" : esc(_("Un administrateur doit ouvrir ce menu une fois pour l'installer."))}</span>${admin ? `<button class="sm" data-install${this._busy ? " disabled" : ""}>${esc(_("Installer"))}</button>` : ""}</div>`;
      const err = this._err ? `<div class="w bad"><span>${esc(_("Installation impossible : {e}", { e: this._err }))}</span></div>` : "";
      let body;
      if (tm.state === "idle") {
        const end = Date.now() + this._pick * 60000;
        body = `<div class="lbl">${esc(_("Arrêter dans"))}</div>
          <div class="durs">${durs.map((d) => `<button class="opt${d === this._pick ? " on" : ""}" data-m="${d}">${esc(durTxt(d))}</button>`).join("")}</div>
          ${hk ? `<div class="note">${esc(_("Le radiateur est à l'arrêt : il passera en {m} pendant le minuteur.", { m: _(MODES[hk].label) }))}</div>` : ""}
          <button class="go" data-start><ha-icon icon="mdi:play"></ha-icon><span>${esc(_("Démarrer"))}</span><small>· ${esc(_("Arrêt à {t}", { t: hhmm(end) }))}</small></button>`;
      } else {
        body = `<div class="cd${tm.state === "paused" ? " paused" : ""}"><b id="big">${clock(tm.left)}</b><small>${tm.state === "paused" ? esc(_("En pause")) : esc(_("Arrêt à {t}", { t: hhmm(tm.end) }))}</small></div>
          <div class="r3">
            <button class="opt" data-add><ha-icon icon="mdi:timer-plus-outline"></ha-icon><span>+15 min</span></button>
            <button class="opt" data-pause><ha-icon icon="${tm.state === "paused" ? "mdi:play" : "mdi:pause"}"></ha-icon><span>${esc(tm.state === "paused" ? _("Reprendre") : _("Pause"))}</span></button>
            <button class="opt" data-cancel><ha-icon icon="mdi:close"></ha-icon><span>${esc(_("Annuler"))}</span></button>
          </div>`;
      }
      const so = c._so;
      const name = cfg.name || (so && so.attributes.friendly_name ? so.attributes.friendly_name.replace(/ mode$/i, "") : cfg.entity);
      this.shadowRoot.innerHTML = `<style>${HolmRadiatorTimer.css()}</style>
        <div class="bk" data-close></div>
        <div class="dlg" role="dialog" aria-modal="true" style="--m:${m.rgb}">
          <div class="hd"><span class="ic"><ha-icon icon="mdi:timer-outline"></ha-icon></span><div class="tt"><b>${esc(_("Arrêt programmé"))}</b><small>${esc(name)}</small></div>
            <button class="x" data-close aria-label="${esc(_("Fermer"))}"><ha-icon icon="mdi:close"></ha-icon></button></div>
          ${warn}${err}${body}
        </div>`;
      const r = this.shadowRoot, q = (sel) => r.querySelector(sel);
      const call = (svc) => h.callService("timer", svc, { entity_id: cfg.timer_entity });
      r.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => this.close()));
      r.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { this._pick = Number(b.dataset.m); this.refresh(); }));
      if (q("[data-start]")) q("[data-start]").addEventListener("click", () => { c._tmStart(this._pick); this.close(); });
      if (q("[data-add]")) q("[data-add]").addEventListener("click", () => c._tmAdd(900));
      if (q("[data-pause]")) q("[data-pause]").addEventListener("click", () => call(tm.state === "paused" ? "start" : "pause"));
      if (q("[data-cancel]")) q("[data-cancel]").addEventListener("click", () => { call("cancel"); this.close(); });
      if (q("[data-install]")) q("[data-install]").addEventListener("click", async () => {
        this._err = null; this._busy = true; this.refresh();
        try { await HolmRadiatorCard.installTimerAuto(h, cfg); }
        catch (e) { this._err = (e && ((e.body && e.body.message) || e.message)) || String(e); }
        this._busy = false;
        setTimeout(() => { this._key = null; this.refresh(); }, 1500);
      });
    }
    static css() {
      return `
      :host { position: fixed; inset: 0; z-index: 9999; display: grid; place-items: center; font-family: var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif); }
      button { font: inherit; color: inherit; border: 0; background: none; cursor: pointer; padding: 0; -webkit-tap-highlight-color: transparent; }
      .bk { position: absolute; inset: 0; background: rgba(0,0,0,.5); backdrop-filter: blur(2px); animation: fade .18s ease; }
      .dlg { position: relative; width: min(360px, calc(100vw - 32px)); box-sizing: border-box; padding: 14px; border-radius: 20px; display: flex; flex-direction: column; gap: 10px;
        color: #e6f2f5; background: linear-gradient(160deg, rgba(24,32,44,.98), rgba(12,17,25,.98)); border: 1px solid rgba(var(--m), .3);
        box-shadow: 0 20px 60px rgba(0,0,0,.55), 0 0 30px -10px rgba(var(--m), .5); animation: pop .2s ease; }
      @keyframes fade { from { opacity: 0; } }
      @keyframes pop { from { opacity: 0; transform: translateY(8px) scale(.97); } }
      .hd { display: flex; align-items: center; gap: 10px; }
      .ic { flex: 0 0 34px; height: 34px; border-radius: 11px; display: grid; place-items: center; background: rgba(var(--m), .16); color: rgb(var(--m)); }
      .ic ha-icon, .x ha-icon { --mdc-icon-size: 20px; }
      .tt { flex: 1; min-width: 0; display: flex; flex-direction: column; }
      .tt b { font-size: 15px; } .tt small { font-size: 12px; color: rgba(220,235,240,.62); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .x { width: 34px; height: 34px; border-radius: 11px; display: grid; place-items: center; color: rgba(220,235,240,.62); }
      .x:hover { background: rgba(255,255,255,.07); }
      .lbl { font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: rgba(220,235,240,.62); }
      .durs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
      .opt { height: 40px; border-radius: 12px; display: flex; align-items: center; justify-content: center; gap: 6px; font-weight: 700; font-size: 13.5px;
        background: rgba(255,255,255,.06); box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); color: #e6f2f5; }
      .opt:hover { background: rgba(255,255,255,.1); }
      .opt.on { color: #fff; background: linear-gradient(180deg, rgba(var(--m), .95), rgba(var(--m), .7)); box-shadow: 0 3px 12px -2px rgba(var(--m), .6); }
      .opt ha-icon { --mdc-icon-size: 18px; }
      .note { font-size: 12px; color: rgba(220,235,240,.72); }
      .go { display: flex; align-items: center; justify-content: center; gap: 7px; height: 44px; border-radius: 13px; font-weight: 700; font-size: 14.5px;
        color: #fff; background: linear-gradient(135deg, rgba(var(--m), .95), rgba(var(--m), .7)); box-shadow: 0 6px 18px -8px rgba(var(--m), .9); }
      .go small { font-weight: 500; opacity: .85; font-size: 12.5px; }
      .go ha-icon { --mdc-icon-size: 19px; }
      .cd { display: flex; flex-direction: column; align-items: center; padding: 4px 0; }
      .cd b { font-size: 44px; font-weight: 700; letter-spacing: -.02em; font-variant-numeric: tabular-nums; color: rgb(var(--m)); line-height: 1.1; }
      .cd.paused b { color: rgba(220,235,240,.62); }
      .cd small { font-size: 12.5px; color: rgba(220,235,240,.62); }
      .r3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
      .r3 .opt { flex-direction: column; gap: 1px; height: 52px; font-size: 12px; }
      .w { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; padding: 8px 10px; border-radius: 12px; font-size: 12px; color: rgb(255,196,92); background: rgba(255,196,92,.12); box-shadow: inset 0 0 0 1px rgba(255,196,92,.3); }
      .w > span { flex: 1 1 160px; min-width: 0; }
      .w ha-icon { --mdc-icon-size: 17px; }
      .w.bad { color: rgb(255,110,110); background: rgba(255,110,110,.12); box-shadow: inset 0 0 0 1px rgba(255,110,110,.3); }
      .sm { height: 30px; padding: 0 12px; border-radius: 9px; font-weight: 700; color: #111; background: rgb(255,196,92); }
      @media (prefers-reduced-motion: reduce) { .bk, .dlg { animation: none; } }`;
    }
  }

  class HolmRadiatorCardEditor extends HTMLElement {
    setConfig(config) {
      this._config = config || {};
      if (this._form && !this._self) this._form.data = this._data();
    }
    set hass(hass) {
      this._hass = hass; setLang(hass, this._config);
      this._render();
    }
    connectedCallback() {
      this._render();
    }
    _data() {
      return { language: "", layout: "card", show_power: true, show_energy: true, show_temperature: true, temperature_tap: "holm", graph_hours: 24, ...this._config };
    }
    _render() {
      if (!this._hass || !this._config) return;
      if (!this._form) {
        const f = document.createElement("ha-form");
        f.schema = [
          { name: "entity", required: true, selector: { entity: { domain: ["select", "input_select", "climate"] } } },
          { type: "grid", name: "", schema: [
            { name: "name", selector: { text: {} } },
            { name: "layout", selector: { select: { mode: "dropdown", options: [{ value: "card", label: _("Carte") }, { value: "compact", label: _("Compacte (1 ligne)") }] } } },
          ] },
          { type: "grid", name: "", schema: [
            { name: "show_power", selector: { boolean: {} } },
            { name: "show_energy", selector: { boolean: {} } },
            { name: "show_temperature", selector: { boolean: {} } },
          ] },
          { type: "grid", name: "", schema: [
            { name: "temperature_tap", selector: { select: { mode: "dropdown", options: [{ value: "holm", label: "Fenêtre HOLM (historique)" }, { value: "more-info", label: "Historique Home Assistant" }] } } },
            { name: "graph_hours", selector: { number: { min: 1, max: 168, step: 1, mode: "box", unit_of_measurement: "h" } } },
          ] },
          { type: "expandable", name: "", title: _("Capteurs (détectés automatiquement si vide)"), schema: [
            { name: "power_entity", selector: { entity: { domain: "sensor", device_class: "power" } } },
            { name: "energy_entity", selector: { entity: { domain: "sensor", device_class: "energy" } } },
            { name: "temperature_entity", selector: { entity: { domain: "sensor", device_class: "temperature" } } },
            { name: "icon", selector: { icon: {} } },
          ] },
          langField(),
          { name: "timer_entity", selector: { entity: { domain: "timer" } } },
          { name: "timer_mode", selector: { select: { mode: "dropdown", options: ["comfort", "comfort1", "comfort2", "eco", "frost"].map((k) => ({ value: k, label: MODES[k].label })) } } },
        ];
        f.schema = locSchema(f.schema);
        const L = {
          entity: _("Radiateur (select fil pilote ou climate)"), name: _("Nom affiché"), layout: _("Mise en page"),
          show_power: _("Puissance"), show_energy: _("Énergie du jour"), show_temperature: _("Température pièce"),
          power_entity: _("Capteur de puissance"), energy_entity: _("Capteur d'énergie"), temperature_entity: _("Capteur de température"), icon: _("Icône"), language: _("Langue"),
          timer_entity: _("Minuteur d'arrêt (entité timer)"), timer_mode: _("Mode du minuteur si le radiateur est à l'arrêt"),
          temperature_tap: _("Toucher sur la température"), graph_hours: _("Durée du graphique par défaut"),
        };
        f.computeLabel = (s) => (L[s.name] ? _(L[s.name]) : s.name);
        f.addEventListener("value-changed", (ev) => {
          ev.stopPropagation();
          this._config = { ...ev.detail.value }; if (!this._config.language) delete this._config.language;
          if (this._config.temperature_tap === "holm") delete this._config.temperature_tap;
          if (!this._config.graph_hours || Number(this._config.graph_hours) === 24) delete this._config.graph_hours;
          this._self = true;
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
          setTimeout(() => (this._self = false), 0);
        });
        this._form = f;
        this.appendChild(f);
        const help = document.createElement("div");
        help.style.cssText = "margin:6px 0 0;font-size:12px;color:var(--secondary-text-color)";
        help.textContent = _("Option : un bouton chronomètre sur la carte pour chauffer pendant une durée choisie puis arrêter le radiateur, avec le décompte.");
        this.appendChild(help);
        this._tmBox = document.createElement("div");
        this._tmBox.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0 4px;font-size:13px";
        this.appendChild(this._tmBox);
      }
      this._form.hass = this._hass;
      this._form.data = this._data();
      this._renderTimerBox();
    }
    // bouton « Créer le minuteur et l'arrêt automatique » (administrateurs)
    _renderTimerBox() {
      const box = this._tmBox, h = this._hass, c = this._config;
      if (!box || !h) return;
      const admin = !!(h.user && h.user.is_admin);
      const tid = c.timer_entity;
      const autoId = tid ? tmAutoId(tid, c.entity) : null;
      const auto = autoId && Object.keys(h.states).some((e) => e.startsWith("automation.") && h.states[e].attributes.id === autoId);
      const key = `${LANG}|${admin}|${tid}|${auto}|${c.entity}|${this._tmBusy}|${this._tmMsg}`;
      if (box._key === key) return;
      box._key = key;
      const btn = (txt, act) => `<button data-act="${act}" style="height:36px;padding:0 14px;border-radius:10px;border:0;cursor:pointer;font:600 13px inherit;color:#fff;background:var(--primary-color)"${this._tmBusy ? " disabled" : ""}>${esc(txt)}</button>`;
      let html = "";
      if (!c.entity) html = "";
      else if (!tid) html = admin ? btn(_("Créer le minuteur et l'arrêt automatique"), "create") : "";
      else if (auto) html = `<span style="color:var(--success-color, #43a047)">${esc(_("Arrêt automatique installé ✓"))}</span>`;
      else html = `<span style="color:var(--warning-color, #ffa000)">${esc(_("L'arrêt automatique n'est pas installé : à 0, rien ne s'arrêtera."))}</span>${admin ? btn(_("Installer"), "install") : `<span>${esc(_("Un administrateur doit ouvrir ce menu une fois pour l'installer."))}</span>`}`;
      if (this._tmMsg) html += `<span style="color:var(--error-color, #db4437)">${esc(this._tmMsg)}</span>`;
      box.innerHTML = html;
      const go = async (act) => {
        this._tmBusy = true; this._tmMsg = null; this._renderTimerBox();
        try {
          let cfg = this._config;
          if (act === "create") {
            const so = h.states[cfg.entity];
            const name = cfg.name || (so && so.attributes.friendly_name ? so.attributes.friendly_name.replace(/ mode$/i, "") : cfg.entity);
            const r = await h.callWS({ type: "timer/create", name: `${_("Arrêt programmé")} ${name}`, icon: "mdi:timer-outline", restore: true });
            cfg = { ...cfg, timer_entity: `timer.${r.id}` };
          }
          await HolmRadiatorCard.installTimerAuto(h, cfg);
          if (cfg !== this._config) {
            this._config = cfg;
            if (this._form) this._form.data = this._data();
            this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
          }
        } catch (e) { this._tmMsg = _("Installation impossible : {e}", { e: (e && ((e.body && e.body.message) || e.message)) || String(e) }); }
        this._tmBusy = false;
        setTimeout(() => { box._key = null; this._renderTimerBox(); }, 1200);
      };
      box.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => go(b.dataset.act)));
    }
  }

  // ======================================================================
  // #2 : fenêtre « historique de la température », sur le modèle de HOLM Climate Card
  // courbe de la pièce, bandes de couleur selon le mode du radiateur, consigne (climate), temps de chauffe (capteur de puissance)
  class HolmRadiatorGraph extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._onKey = (e) => { if (e.key === "Escape") this.close(); };
      this._onResize = () => this._draw();
    }
    open(hass, o) {
      this._hass = hass;
      setLang(hass, o.cfg);
      this._o = o;
      this._hours = o.hours;
      this._data = null;
      this._build();
      document.addEventListener("keydown", this._onKey);
      window.addEventListener("resize", this._onResize);
      requestAnimationFrame(() => this.shadowRoot.querySelector(".bg").classList.add("on"));
      this._load();
    }
    close() {
      document.removeEventListener("keydown", this._onKey);
      window.removeEventListener("resize", this._onResize);
      const bg = this.shadowRoot.querySelector(".bg");
      if (bg) bg.classList.remove("on");
      setTimeout(() => { this.shadowRoot.innerHTML = ""; }, 220);
    }
    _build() {
      const hl = (h) => (h % 24 === 0 && h >= 48 && h !== 48 ? _("{n} j", { n: h / 24 }) : _("{n} h", { n: h }));
      const R = [6, 24, 48, 168];
      if (!R.includes(this._hours)) R.push(this._hours);
      R.sort((a, b) => a - b);
      this.shadowRoot.innerHTML = `<style>${HolmRadiatorGraph.css()}</style>
        <div class="bg${this._o.light ? " light" : ""}"><div class="dlg" role="dialog" aria-label="${esc(_("Historique de la température"))}">
          <div class="hd"><div class="tt"><b>${esc(this._o.name)}</b><small>${esc(_("Température de la pièce"))}</small></div>
            <div class="rg">${R.map((h) => `<button data-h="${h}" class="${h === this._hours ? "on" : ""}">${hl(h)}</button>`).join("")}</div>
            <button class="x" aria-label="${esc(_("Fermer"))}"><ha-icon icon="mdi:close"></ha-icon></button></div>
          <div class="stats" id="stats"></div>
          <div class="ch" id="ch"><div class="ld">${esc(_("Chargement…"))}</div></div>
          <div class="lg" id="lg"></div>
        </div></div>`;
      const r = this.shadowRoot;
      r.querySelector(".bg").addEventListener("click", (e) => { if (e.target.classList.contains("bg")) this.close(); });
      r.querySelector(".x").addEventListener("click", () => this.close());
      r.querySelectorAll(".rg button").forEach((b) => b.addEventListener("click", () => {
        this._hours = Number(b.dataset.h);
        r.querySelectorAll(".rg button").forEach((x) => x.classList.toggle("on", x === b));
        this._load();
      }));
    }
    async _load() {
      const seq = (this._seq = (this._seq || 0) + 1);
      const o = this._o;
      const end = new Date(), start = new Date(end - this._hours * 3600e3);
      const ch = this.shadowRoot.getElementById("ch");
      if (ch && !this._data) ch.innerHTML = `<div class="ld">${esc(_("Chargement…"))}</div>`;
      try {
        const base = { type: "history/history_during_period", start_time: start.toISOString(), end_time: end.toISOString(), significant_changes_only: false };
        const mini = { minimal_response: true, no_attributes: true };
        const [re, se, pe] = await Promise.all([
          this._hass.callWS({ ...base, entity_ids: [o.entity], ...(o.climate ? { minimal_response: false, no_attributes: false } : mini) }),
          o.sensor ? this._hass.callWS({ ...base, entity_ids: [o.sensor], ...mini }) : null,
          o.power ? this._hass.callWS({ ...base, entity_ids: [o.power], minimal_response: false, no_attributes: false }) : null,
        ]);
        if (seq !== this._seq) return;
        const t = (x) => (x.lu != null ? x.lu : x.lc) * 1000;
        let attrs = {};
        const rad = ((re && re[o.entity]) || []).map((x) => { if (x.a) attrs = { ...attrs, ...x.a }; return { t: t(x), s: x.s, a: attrs }; });
        const temp = o.sensor
          ? ((se && se[o.sensor]) || []).map((x) => ({ t: t(x), v: parseFloat(x.s) })).filter((p) => !isNaN(p.v))
          : rad.map((x) => ({ t: x.t, v: Number(x.a.current_temperature) })).filter((p) => !isNaN(p.v) && p.v !== 0);
        const modeOf = (x) => (x.s === "unavailable" || x.s === "unknown" ? null : o.climate ? (x.s === "off" ? "off" : norm(x.a.preset_mode) || (x.s === "heat" ? "comfort" : null)) : norm(x.s));
        const target = o.climate ? rad.map((x) => ({ t: x.t, v: x.s === "off" || x.s === "unavailable" || x.a.temperature == null ? null : Number(x.a.temperature) })) : [];
        // intervalles : [{ k, t0, t1 }] fusionnés
        const spans = (rows, keyOf) => {
          const out = [];
          rows.forEach((x, i) => {
            const k = keyOf(x), t1 = i + 1 < rows.length ? rows[i + 1].t : +end;
            if (!k) return;
            const last = out[out.length - 1];
            if (last && last.k === k && last.t1 >= x.t) last.t1 = t1; else out.push({ k, t0: x.t, t1 });
          });
          return out;
        };
        const modes = spans(rad, modeOf).filter((b) => b.k !== "off");
        let heat = null;
        if (o.power && pe && pe[o.power]) {
          const rows = pe[o.power].map((x) => { const v = parseFloat(x.s), u = x.a && x.a.unit_of_measurement; return { t: t(x), w: isNaN(v) ? null : u === "kW" ? v * 1000 : v }; });
          heat = spans(rows, (x) => (x.w != null && x.w > ACTIVE_W ? "heat" : null));
        }
        this._data = { t0: +start, t1: +end, temp, target, modes, heat };
        this._draw();
      } catch (e) {
        if (ch) ch.innerHTML = `<div class="ld">${esc(_("Erreur"))} : ${esc(e && e.message ? e.message : e)}</div>`;
      }
    }
    _draw() {
      const d = this._data, ch = this.shadowRoot.getElementById("ch");
      if (!d || !ch) return;
      const st = this.shadowRoot.getElementById("stats"), lg = this.shadowRoot.getElementById("lg");
      if (!d.temp.length) { ch.innerHTML = `<div class="ld">${esc(_("Aucune donnée sur cette période."))}</div>`; st.innerHTML = ""; lg.innerHTML = ""; return; }
      const W = Math.max(280, ch.clientWidth || 600), H = Math.round(Math.min(340, Math.max(200, W * 0.45)));
      const P = { l: 34, r: 12, t: 10, b: 24 };
      const vals = [...d.temp.map((p) => p.v), ...d.target.filter((p) => p.v != null).map((p) => p.v)];
      let lo = Math.floor(Math.min(...vals) - 0.5), hi = Math.ceil(Math.max(...vals) + 0.5);
      if (hi - lo < 3) { const m = (hi + lo) / 2; lo = Math.floor(m - 1.5); hi = Math.ceil(m + 1.5); }
      const x = (t) => P.l + ((t - d.t0) / (d.t1 - d.t0)) * (W - P.l - P.r);
      const y = (v) => P.t + (1 - (v - lo) / (hi - lo)) * (H - P.t - P.b);
      const fr = (v) => fmtN(v, 1);
      const ys = []; const yStep = hi - lo > 12 ? 4 : hi - lo > 6 ? 2 : 1;
      for (let v = Math.ceil(lo / yStep) * yStep; v <= hi; v += yStep) ys.push(v);
      const hStep = this._hours <= 6 ? 1 : this._hours <= 24 ? 3 : this._hours <= 48 ? 6 : 24;
      const xs = []; const f = new Date(d.t0); f.setMinutes(0, 0, 0);
      for (let t = +f; t <= d.t1; t += 3600e3) { const dt = new Date(t); if (t >= d.t0 && (hStep === 24 ? dt.getHours() === 0 : dt.getHours() % hStep === 0)) xs.push(t); }
      const lbl = (t) => { const dt = new Date(t); return hStep === 24 ? dt.toLocaleDateString(NUMLOC, { weekday: "short", day: "numeric" }) : _("{n}h", { n: dt.getHours() }); };
      const pts = d.temp.map((p) => [x(Math.max(p.t, d.t0)), y(p.v)]);
      pts.push([x(d.t1), pts[pts.length - 1][1]]);
      const line = "M" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L");
      const area = line + ` L${x(d.t1).toFixed(1)} ${H - P.b} L${pts[0][0].toFixed(1)} ${H - P.b} Z`;
      let tg = "", prev = null;
      d.target.forEach((p, i) => {
        const t0 = Math.max(p.t, d.t0), t1 = i + 1 < d.target.length ? d.target[i + 1].t : d.t1;
        if (p.v == null || t1 <= d.t0) { prev = null; return; }
        tg += (prev == null ? `M${x(t0).toFixed(1)} ${y(p.v).toFixed(1)}` : ` L${x(t0).toFixed(1)} ${y(p.v).toFixed(1)}`) + ` L${x(t1).toFixed(1)} ${y(p.v).toFixed(1)}`;
        prev = p.v;
      });
      const rect = (b, yy, hh, attr) => { const a = x(Math.max(b.t0, d.t0)), z = x(Math.min(b.t1, d.t1)); return z > a ? `<rect ${attr} x="${a.toFixed(1)}" y="${yy}" width="${(z - a).toFixed(1)}" height="${hh}"/>` : ""; };
      const bands = d.modes.map((b) => rect(b, P.t, H - P.t - P.b, `class="bm" style="fill:rgba(${MODES[b.k].rgb},.16)"`)).join("");
      const heat = (d.heat || []).map((b) => rect(b, H - P.b - 4, 4, `class="bh"`)).join("");
      ch.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
        <defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a4a" stop-opacity=".35"/><stop offset="1" stop-color="#ff9a4a" stop-opacity="0"/></linearGradient></defs>
        ${bands}
        ${ys.map((v) => `<line class="gl" x1="${P.l}" x2="${W - P.r}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}"/><text class="yl" x="${P.l - 6}" y="${(y(v) + 3.5).toFixed(1)}">${v}°</text>`).join("")}
        ${xs.map((t) => `<text class="xl" x="${x(t).toFixed(1)}" y="${H - 6}">${lbl(t)}</text>`).join("")}
        <path class="ar" d="${area}"/>
        ${tg ? `<path class="tg" d="${tg}"/>` : ""}
        <path class="ln" d="${line}"/>
        ${heat}
        <g class="hv" style="display:none"><line class="hl" y1="${P.t}" y2="${H - P.b}"/><circle r="4"/></g>
      </svg><div class="tip" style="display:none"></div>`;
      // statistiques
      const tv = d.temp.map((p) => p.v);
      const avg = tv.reduce((a, b) => a + b, 0) / tv.length;
      const mins = (list) => list.reduce((a, b) => a + Math.max(0, Math.min(b.t1, d.t1) - Math.max(b.t0, d.t0)), 0) / 60000;
      const dur = (m) => (m >= 60 ? `${Math.floor(m / 60)} h ${String(Math.round(m % 60)).padStart(2, "0")}` : `${Math.round(m)} min`);
      const heatMin = d.heat ? mins(d.heat) : null;
      const seen = MAIN.filter((k) => k !== "off" && d.modes.some((b) => b.k === k)).reverse();
      st.innerHTML = `<div><small>${esc(_("Actuelle"))}</small><b>${fr(tv[tv.length - 1])}°</b></div><div><small>${esc(_("Min"))}</small><b>${fr(Math.min(...tv))}°</b></div><div><small>${esc(_("Max"))}</small><b>${fr(Math.max(...tv))}°</b></div><div><small>${esc(_("Moyenne"))}</small><b>${fr(avg)}°</b></div>`
        + (heatMin != null ? `<div class="sh"><small>${esc(_("En chauffe"))}</small><b>${dur(heatMin)}</b></div>` : "")
        + seen.map((k) => { const m = mins(d.modes.filter((b) => b.k === k)); return m > 0.5 ? `<div class="sm" style="--c:${MODES[k].rgb}"><small>${esc(_(MODES[k].label))}</small><b>${dur(m)}</b></div>` : ""; }).join("");
      lg.innerHTML = `<span><i class="lt"></i>${esc(_("Température"))}</span>`
        + (tg ? `<span><i class="lc"></i>${esc(_("Consigne"))}</span>` : "")
        + seen.map((k) => `<span><i class="lm" style="background:rgba(${MODES[k].rgb},.45)"></i>${esc(_(MODES[k].label))}</span>`).join("")
        + (d.heat ? `<span><i class="lh"></i>${esc(_("En chauffe"))}</span>` : "");
      // survol
      const svg = ch.querySelector("svg"), hv = ch.querySelector(".hv"), tip = ch.querySelector(".tip");
      const at = (arr, t) => { let r = null; for (const p of arr) { if (p.t <= t) r = p; else break; } return r; };
      const mAt = (t) => { const b = d.modes.find((m) => m.t0 <= t && t < m.t1); return b ? MODES[b.k] : MODES.off; };
      const show = (ev) => {
        const rc = svg.getBoundingClientRect();
        const px = ((ev.clientX - rc.left) / rc.width) * W;
        if (px < P.l || px > W - P.r) { hv.style.display = "none"; tip.style.display = "none"; return; }
        const t = d.t0 + ((px - P.l) / (W - P.l - P.r)) * (d.t1 - d.t0);
        const p = at(d.temp, t) || d.temp[0], c = at(d.target, t), m = mAt(t);
        hv.style.display = ""; hv.querySelector("line").setAttribute("x1", px); hv.querySelector("line").setAttribute("x2", px);
        hv.querySelector("circle").setAttribute("cx", px); hv.querySelector("circle").setAttribute("cy", y(p.v));
        tip.style.display = "";
        tip.innerHTML = `<small>${new Date(t).toLocaleString(NUMLOC, { weekday: "short", hour: "2-digit", minute: "2-digit" })}</small><b>${fr(p.v)}°</b><span style="color:rgb(${m.rgb})">${esc(_(m.label))}</span>${c && c.v != null ? `<span>${esc(_("Consigne {v}°", { v: fr(c.v) }))}</span>` : ""}`;
        const tx = (px / W) * rc.width;
        tip.style.left = `${Math.min(Math.max(tx, 60), rc.width - 60)}px`;
      };
      svg.addEventListener("pointermove", show);
      svg.addEventListener("pointerdown", show);
      svg.addEventListener("pointerleave", () => { hv.style.display = "none"; tip.style.display = "none"; });
    }
    static css() {
      return `
      .bg { position: fixed; inset: 0; z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 16px; box-sizing: border-box;
        background: rgba(4,8,12,.6); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); opacity: 0; transition: opacity .2s;
        font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, system-ui, sans-serif)); }
      .bg.on { opacity: 1; }
      .dlg { width: 100%; max-width: 760px; max-height: 100%; overflow: auto; box-sizing: border-box; padding: 16px; border-radius: 22px; color: #e6f2f5;
        background: linear-gradient(160deg, rgba(22,30,40,.98), rgba(10,15,22,.99)); border: 1px solid rgba(255,255,255,.08); box-shadow: 0 20px 60px rgba(0,0,0,.5);
        transform: translateY(12px) scale(.98); transition: transform .22s; }
      .bg.on .dlg { transform: none; }
      button { font: inherit; color: inherit; border: 0; background: none; cursor: pointer; padding: 0; }
      .hd { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
      .tt { flex: 1; min-width: 140px; display: flex; flex-direction: column; } .tt b { font-size: 16px; } .tt small { font-size: 12px; color: rgba(220,235,240,.62); }
      .rg { display: flex; gap: 3px; padding: 3px; border-radius: 12px; background: rgba(0,0,0,.3); }
      .rg button { height: 30px; padding: 0 10px; border-radius: 9px; font-size: 12.5px; font-weight: 700; color: rgba(220,235,240,.7); }
      .rg button.on { color: #fff; background: rgba(255,128,48,.85); }
      .x { width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.07); }
      .x ha-icon { --mdc-icon-size: 18px; }
      .stats { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 6px; margin: 12px 0 8px; }
      .stats div { min-width: 0; padding: 7px 10px; border-radius: 12px; background: rgba(255,255,255,.05); display: flex; flex-direction: column; }
      .stats small { font-size: 10.5px; text-transform: uppercase; letter-spacing: .06em; color: rgba(220,235,240,.6); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .stats b { font-size: 17px; font-variant-numeric: tabular-nums; }
      .stats .sm { box-shadow: inset 3px 0 0 rgb(var(--c)); } .stats .sh { box-shadow: inset 3px 0 0 #ff6a1e; }
      .ch { position: relative; min-height: 200px; }
      .ch svg { display: block; width: 100%; height: auto; touch-action: pan-y; }
      .ld { display: grid; place-items: center; min-height: 200px; font-size: 13px; color: rgba(220,235,240,.62); text-align: center; }
      .gl { stroke: rgba(255,255,255,.07); } .yl, .xl { fill: rgba(220,235,240,.55); font-size: 10.5px; } .yl { text-anchor: end; } .xl { text-anchor: middle; }
      .ar { fill: url(#ga); } .ln { fill: none; stroke: #ff9a4a; stroke-width: 2.2; stroke-linejoin: round; }
      .tg { fill: none; stroke: rgba(255,255,255,.75); stroke-width: 1.5; stroke-dasharray: 5 4; }
      .bh { fill: #ff6a1e; }
      .hl { stroke: rgba(255,255,255,.35); stroke-dasharray: 3 3; } .hv circle { fill: #fff; stroke: #ff9a4a; stroke-width: 2; }
      .tip { position: absolute; top: 4px; transform: translateX(-50%); padding: 6px 9px; border-radius: 10px; background: rgba(15,22,30,.95); box-shadow: 0 6px 18px rgba(0,0,0,.4);
        display: flex; flex-direction: column; align-items: center; pointer-events: none; font-size: 12px; white-space: nowrap; }
      .tip small { color: rgba(220,235,240,.6); font-size: 11px; } .tip b { font-size: 15px; } .tip span { color: rgba(220,235,240,.75); font-size: 11px; font-weight: 600; }
      .lg { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 8px; font-size: 11.5px; color: rgba(220,235,240,.65); }
      .lg span { display: flex; align-items: center; gap: 5px; } .lg i { width: 14px; height: 3px; border-radius: 2px; display: inline-block; }
      .lt { background: #ff9a4a; } .lc { background: repeating-linear-gradient(90deg, #fff 0 4px, transparent 4px 7px); } .lm { height: 9px !important; } .lh { height: 4px !important; background: #ff6a1e; }
      .bg.light { background: rgba(226,232,240,.6); }
      .bg.light .dlg { color: #16202a; background: linear-gradient(160deg, rgba(255,255,255,.99), rgba(241,245,249,.99)); border-color: rgba(15,23,42,.08); box-shadow: 0 20px 60px rgba(15,23,42,.18); }
      .bg.light .tt small, .bg.light .stats small, .bg.light .ld, .bg.light .tip small, .bg.light .lg { color: rgba(22,32,42,.6); }
      .bg.light .rg { background: rgba(15,23,42,.06); } .bg.light .rg button { color: rgba(22,32,42,.7); } .bg.light .rg button.on { color: #fff; }
      .bg.light .x, .bg.light .stats div { background: rgba(15,23,42,.05); }
      .bg.light .gl { stroke: rgba(15,23,42,.08); } .bg.light .yl, .bg.light .xl { fill: rgba(22,32,42,.55); }
      .bg.light .tg { stroke: rgba(15,23,42,.6); } .bg.light .hl { stroke: rgba(15,23,42,.3); }
      .bg.light .tip { background: rgba(255,255,255,.97); box-shadow: 0 6px 18px rgba(15,23,42,.15); } .bg.light .tip span { color: rgba(22,32,42,.7); }
      .bg.light .lc { background: repeating-linear-gradient(90deg, #475569 0 4px, transparent 4px 7px); }
      @media (max-width: 480px) { .bg { padding: 8px; align-items: flex-end; } .dlg { border-radius: 22px 22px 14px 14px; padding: 12px; } }`;
    }
  }

  if (!customElements.get("holm-radiator-card")) customElements.define("holm-radiator-card", HolmRadiatorCard);
  if (!customElements.get("holm-radiator-timer")) customElements.define("holm-radiator-timer", HolmRadiatorTimer);
  if (!customElements.get("holm-radiator-card-editor")) customElements.define("holm-radiator-card-editor", HolmRadiatorCardEditor);
  if (!customElements.get("holm-radiator-graph")) customElements.define("holm-radiator-graph", HolmRadiatorGraph);
  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === "holm-radiator-card")) {
    setLang(document.querySelector("home-assistant")?.hass);
    window.customCards.push({
      type: "holm-radiator-card",
      name: _("HOLM Radiateur"),
      description: _("Radiateur électrique fil pilote : ambiance animée selon le mode (Confort, Éco, Hors-gel, Arrêt), puissance et énergie du jour."),
      preview: true,
    });
  }
})();

console.info("%c HOLM-RADIATOR %c 1.4.0 ", "background:#ff7a28;color:#111;border-radius:3px 0 0 3px", "background:#123;color:#fff;border-radius:0 3px 3px 0");
