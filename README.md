# 日本語を学ぼう — Japanisch lernen

Eine kleine, eigenständige Web-App (kein Build-Tool nötig) zum Japanischlernen — im Stil japanischer Webseiten gehalten: Washi-Papieroptik, Rot/Schwarz/Gold-Farbschema, Seigaiha-Wellenmuster und Mincho-Typografie.

## Inhalte

- **ひらがな (Hiragana)** — alle Grundzeichen, Dakuten/Handakuten und Yōon-Kombinationen
- **カタカナ (Katakana)** — wie Hiragana, plus erweiterte Kombinationen für Lehnwörter (z. B. ファ, ヴィ, ティ)
- **単語 (Vokabeln)** — über 100 Wörter in Kategorien wie Zahlen, Farben, Familie, Essen, Tiere, Zeit, Körperteile, Orte, Verben, Adjektive, Alltag
- **フレーズ (Phrasen)** — ca. 55 Alltagsredewendungen für Begrüßung, Höflichkeit, Restaurant, Einkaufen, Unterwegs, Notfälle und Small Talk

## Funktionen

- 🔊 Aussprache per Sprachausgabe des Browsers (Web Speech API, `lang="ja-JP"`)
- Flip-Karten für Vokabeln, anklickbare Kana-Kacheln, Filter nach Kategorie
- „Gelernt“-Markierung mit Fortschrittsbalken pro Bereich (gespeichert in `localStorage`, bleibt nach Neuladen erhalten)
- Multiple-Choice-Quiz für jeden Bereich (10 Fragen, zufällig ausgewählt)
- Reagiert auf helles/dunkles Systemdesign

## Nutzung

Kein Build-Schritt nötig — einfach `index.html` im Browser öffnen, oder lokal servieren:

```bash
python3 -m http.server 8080
# dann im Browser: http://localhost:8080
```

## Struktur

```
index.html          Seitenstruktur
css/style.css        Gesamtes Styling
data/hiragana.js     Hiragana-Zeichensatz
data/katakana.js     Katakana-Zeichensatz
data/vocab.js        Vokabelliste
data/phrases.js      Phrasenliste
js/app.js            Navigation, Rendering, Sprachausgabe, Fortschritt, Quiz
```

Für die beste Sprachausgabe-Qualität sollte eine japanische Stimme im Betriebssystem installiert sein.
