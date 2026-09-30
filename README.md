# MeinRezepteBackend

Backend-API für die Verwaltung von Rezepten. Die Anwendung stellt eine REST-Schnittstelle bereit, über die Rezepte gespeichert, gelesen, bearbeitet und gelöscht werden können. Die Daten werden in einer MongoDB-Datenbank abgelegt.

## Projektüberblick

Das Projekt wurde als serverseitiges Backend für eine Rezeptanwendung entwickelt. Der Server verarbeitet HTTP-Anfragen, validiert die eingehenden Daten und kommuniziert mit MongoDB. Dadurch kann ein Frontend Rezepte über standardisierte REST-Endpunkte verwalten, ohne direkt auf die Datenbank zugreifen zu müssen.

Der aktuelle Funktionsumfang umfasst das Anlegen, Abrufen, Aktualisieren und Löschen von Rezepten. Beim Erstellen eines Rezepts werden der Rezeptname und eine Liste von Zutaten gespeichert. Beim Aktualisieren wird die Zutatenliste eines bestehenden Rezepts geändert.

> **Hinweis:** Im laufenden Backend wird keine künstliche Intelligenz ausgeführt. KI wurde beziehungsweise kann bei der Entwicklung unterstützend für Codeverbesserungen, Fehlersuche, Strukturierung und Dokumentation eingesetzt werden. Die fachliche Prüfung und die endgültige Entscheidung über den Code bleiben beim Entwickler.

## Funktionen

| Funktion | Beschreibung |
|---|---|
| Rezept erstellen | Speichert ein neues Rezept mit Name und Zutatenliste. |
| Rezepte anzeigen | Lädt alle gespeicherten Rezepte aus der MongoDB. |
| Zutaten aktualisieren | Ersetzt die Zutatenliste eines vorhandenen Rezepts. |
| Rezept löschen | Löscht ein Rezept anhand seiner MongoDB-ID. |
| Eingabevalidierung | Prüft, ob Pflichtfelder vorhanden sind und den erwarteten Datentyp besitzen. |
| CORS-Unterstützung | Ermöglicht Anfragen von einem getrennten Frontend, sofern dieses durch die Browser-Regeln zugelassen wird. |

## Verwendete Technologien und Werkzeuge

| Technologie oder Werkzeug | Verwendung im Projekt |
|---|---|
| **Node.js** | Laufzeitumgebung für das serverseitige JavaScript. |
| **Express** | Erstellt den HTTP-Server und definiert die API-Routen. |
| **MongoDB** | Nichtrelationale Datenbank zur Speicherung der Rezepte. |
| **MongoDB Node.js Driver** | Stellt die Verbindung zu MongoDB her und führt Datenbankoperationen aus. |
| **dotenv** | Liest Konfigurationswerte wie `MONGO_URI` aus einer `.env`-Datei. |
| **cors** | Aktiviert die CORS-Middleware für Frontend-Anfragen. |
| **nodemon** | Startet den Server während der Entwicklung nach Dateiänderungen automatisch neu. |
| **HTTP-Modul von Node.js** | Wird in den manuellen Testdateien verwendet, um API-Anfragen ohne zusätzliches Testframework auszuführen. |

Die verwendeten Kerntechnologien sind in den offiziellen Dokumentationen beschrieben: [Node.js][1], [Express][2], [MongoDB Node.js Driver][3], [dotenv][4] und [CORS][5].

## Architektur

Die Anwendung ist in mehrere Verantwortungsbereiche aufgeteilt. `backend/server.js` ist der Einstiegspunkt. Dort werden Express, CORS und JSON-Verarbeitung eingerichtet, die Root-Route registriert und die Verbindung zur Datenbank vor dem Start des HTTP-Servers hergestellt.

Die Datei `backend/routes/recipeRoutes.js` definiert die verfügbaren Rezept-Endpunkte. Die eigentliche Geschäftslogik befindet sich in `backend/controllers/recipeController.js`. Dort werden Daten gelesen, gespeichert, aktualisiert und gelöscht. `backend/validation.js` prüft die eingehenden Daten, bevor sie in die Datenbank geschrieben werden.

Die Datei `backend/db.js` kapselt die MongoDB-Verbindung. Der Controller greift über `getDB()` auf die bereits verbundene Datenbank zu. Als Datenbankname wird im Projekt fest `meinerezepte` verwendet; als Collection wird `recipes` verwendet.

```text
meinerezeptebackend-main/
├── backend/
│   ├── controllers/
│   │   └── recipeController.js    # CRUD-Logik für Rezepte
│   ├── routes/
│   │   └── recipeRoutes.js        # Definition der Rezept-Endpunkte
│   ├── db.js                      # MongoDB-Verbindung
│   ├── server.js                  # Startpunkt des Servers
│   ├── validation.js              # Validierung der Eingaben
│   ├── test-get.js                # Manueller GET-Test
│   ├── test-post.js               # Manueller POST-Test
│   ├── test-put.js                # Manueller PUT-Test
│   ├── test-delete.js             # Manueller DELETE-Test
│   └── test-validation.js         # Manueller Validierungstest
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Voraussetzungen

Für die lokale Ausführung werden eine installierte Node.js-Version mit npm sowie eine erreichbare MongoDB-Instanz benötigt. MongoDB kann lokal betrieben oder über einen Cloud-Dienst bereitgestellt werden. Die Anwendung benötigt außerdem eine gültige MongoDB-Verbindungszeichenfolge.

| Voraussetzung | Zweck |
|---|---|
| Node.js und npm | Installation der Abhängigkeiten und Ausführung des Servers |
| MongoDB | Speicherung der Rezeptdaten |
| `MONGO_URI` | Verbindungszeichenfolge zur MongoDB |
| Freier Port, standardmäßig `3000` | HTTP-Zugriff auf die API |

## Installation

Repository zunächst klonen oder in das Projektverzeichnis wechseln:

```bash
git clone <REPOSITORY-URL>
cd meinerezeptebackend-main
```

Danach die Abhängigkeiten installieren:

```bash
npm install
```

## Umgebungsvariablen und Datenbankverbindung

Im Projektverzeichnis muss eine Datei mit dem Namen `.env` angelegt werden. Darin wird die MongoDB-Verbindungszeichenfolge hinterlegt:

```env
MONGO_URI=mongodb://127.0.0.1:27017
```

Für eine MongoDB-Cloud-Verbindung kann beispielsweise eine entsprechende URI des verwendeten Cloud-Anbieters eingetragen werden:

```env
MONGO_URI=mongodb+srv://<BENUTZERNAME>:<PASSWORT>@<CLUSTER>.mongodb.net/?retryWrites=true&w=majority
```

Die Anwendung liest `MONGO_URI` mit `dotenv` ein. Beim Start wird zunächst eine Verbindung zu MongoDB aufgebaut. Anschließend verwendet das Backend die Datenbank `meinerezepte` und die Collection `recipes`. Wenn keine Verbindung hergestellt werden kann, wird der Fehler protokolliert und der Startvorgang beendet.

> **Sicherheit:** Zugangsdaten dürfen nicht direkt in den Quellcode geschrieben oder in Git veröffentlicht werden. Die `.env`-Datei sollte in `.gitignore` aufgenommen werden. Im aktuellen Projekt werden bereits `node_modules/` und `.idea/` ignoriert; für produktive Nutzung sollte zusätzlich `.env` ergänzt werden.

Empfohlene Ergänzung für `.gitignore`:

```gitignore
node_modules/
.idea/
.env
```

## Server starten

Für den normalen Start wird folgendes Kommando verwendet:

```bash
npm start
```

Der Server läuft anschließend standardmäßig unter:

```text
http://localhost:3000
```

Der Port kann über die Umgebungsvariable `PORT` geändert werden:

```env
PORT=3001
MONGO_URI=mongodb://127.0.0.1:27017
```

Für die Entwicklung mit automatischem Neustart steht das Skript `dev` zur Verfügung:

```bash
npm run dev
```

## API-Dokumentation

Alle Rezept-Endpunkte beginnen mit dem Präfix `/api/recipes`. Die API verwendet JSON als Anfrage- und Antwortformat.

### Serverstatus prüfen

```http
GET /
```

Beispielantwort:

```json
{
  "message": "Mein Rezepte Backend läuft!"
}
```

### Alle Rezepte abrufen

```http
GET /api/recipes
```

Die Antwort enthält ein Array mit allen Dokumenten aus der Collection `recipes`.

Beispielantwort:

```json
[
  {
    "_id": "66a8d99f1d58d0b1e2c4e468",
    "name": "Spaghetti Carbonara",
    "ingredients": [
      "Spaghetti",
      "Eier",
      "Parmesan",
      "Speck"
    ]
  }
]
```

Bei einem Fehler beim Laden wird der Statuscode `500` mit einer Fehlermeldung zurückgegeben.

### Neues Rezept erstellen

```http
POST /api/recipes
Content-Type: application/json
```

Beispielanfrage:

```json
{
  "name": "Spaghetti Carbonara",
  "ingredients": [
    "Spaghetti",
    "Eier",
    "Parmesan",
    "Speck"
  ]
}
```

Bei erfolgreicher Speicherung antwortet die API mit dem Statuscode `201`:

```json
{
  "message": "Rezept erfolgreich gespeichert",
  "recipeId": "66a8d99f1d58d0b1e2c4e468"
}
```

Der Name muss ein nicht-leerer Text sein. `ingredients` muss ein Array sein, und jedes Element des Arrays muss ein nicht-leerer Text sein. Bei ungültigen Daten wird `400 Bad Request` zurückgegeben.

### Zutaten eines Rezepts aktualisieren

```http
PUT /api/recipes/:id
Content-Type: application/json
```

Beispielanfrage:

```http
PUT /api/recipes/66a8d99f1d58d0b1e2c4e468
```

```json
{
  "ingredients": [
    "Spaghetti",
    "Eier",
    "Parmesan",
    "Speck",
    "Pfeffer"
  ]
}
```

Die API aktualisiert ausschließlich das Feld `ingredients`. Bei erfolgreicher Aktualisierung wird folgende Antwort zurückgegeben:

```json
{
  "message": "Zutaten erfolgreich aktualisiert"
}
```

Ist das Rezept nicht vorhanden, antwortet die API mit `404`. Bei einer ungültigen Zutatenliste wird `400` zurückgegeben.

### Rezept löschen

```http
DELETE /api/recipes/:id
```

Beispiel:

```http
DELETE /api/recipes/66a8d99f1d58d0b1e2c4e468
```

Erfolgreiche Antwort:

```json
{
  "message": "Rezept erfolgreich gelöscht"
}
```

Wenn kein Rezept mit dieser ID gefunden wird, antwortet die API mit `404`.

## Validierung

Die Validierung ist in `backend/validation.js` zentralisiert. Für ein neues Rezept werden folgende Regeln angewendet:

| Feld | Regel |
|---|---|
| `name` | Muss ein String sein und darf nach dem Entfernen von Leerzeichen nicht leer sein. |
| `ingredients` | Muss ein Array sein. |
| Eintrag in `ingredients` | Jeder Eintrag muss ein nicht-leerer String sein. |

Beim Aktualisieren wird nur die Zutatenliste validiert. Die Validierung erfolgt vor dem Datenbankzugriff, damit ungültige Daten nicht gespeichert werden.

## Manuelle Tests

Das Projekt enthält einfache Node.js-Skripte für manuelle API-Tests. Zuerst muss der Server laufen:

```bash
npm start
```

Danach können die Testdateien in einem zweiten Terminal ausgeführt werden:

```bash
node backend/test-get.js
node backend/test-post.js
node backend/test-put.js
node backend/test-delete.js
node backend/test-validation.js
```

Die Testdateien geben den HTTP-Status und die Antwort des Servers in der Konsole aus. Die Dateien `test-put.js` und `test-delete.js` enthalten feste Beispiel-IDs. Für eigene Tests müssen diese IDs durch die ID eines tatsächlich vorhandenen MongoDB-Dokuments ersetzt werden.

Das Skript `test-validation.js` sendet absichtlich eine ungültige Anfrage, weil `ingredients` dort als String statt als Array übertragen wird. Erwartet wird eine Antwort mit dem Status `400`.

> Das in `package.json` vorhandene npm-Skript `test` ist aktuell nur ein Platzhalter und führt noch keine automatisierte Test-Suite aus. Die vorhandenen Tests sind manuelle HTTP-Testskripte und kein Testframework wie Jest, Mocha oder Vitest.

## KI-Unterstützung während der Entwicklung

Im Quellcode gibt es keine KI- oder LLM-Integration. Es werden weder ein KI-SDK noch ein KI-Endpunkt oder ein KI-Modell zur Laufzeit aufgerufen.

KI kann bei diesem Projekt jedoch unterstützend in folgenden Entwicklungsphasen eingesetzt worden sein:

| Entwicklungsbereich | Möglicher Einsatz der KI | Verantwortung des Entwicklers |
|---|---|---|
| Codeverbesserung | Vorschläge zur besseren Strukturierung von Server, Routen, Controllern und Validierung. | Den Vorschlag prüfen, an die eigene Architektur anpassen und testen. |
| Fehlersuche | Unterstützung beim Erkennen von Fehlern in HTTP-Anfragen, MongoDB-Zugriffen oder Validierungslogik. | Fehlermeldungen reproduzieren und die Korrektur selbst verifizieren. |
| Dokumentation | Formulierung und Strukturierung dieser README sowie Erklärung der API. | Prüfen, ob die Dokumentation tatsächlich mit dem vorhandenen Code übereinstimmt. |
| Lernunterstützung | Erklärung von Express, REST, MongoDB und Umgebungsvariablen. | Die Funktionsweise verstehen und nicht ungeprüft generierten Code übernehmen. |

Eine geeignete transparente Formulierung für eine Projektpräsentation lautet:

> Bei der Entwicklung wurde künstliche Intelligenz unterstützend für Codeverbesserungen, Fehlersuche und Dokumentation verwendet. Die KI hat keine eigenständige Laufzeitfunktion im Backend. Der erzeugte beziehungsweise vorgeschlagene Code wurde vom Entwickler geprüft, angepasst und durch manuelle API-Tests validiert.

## Auffälligkeiten und mögliche Verbesserungen

Die aktuelle Implementierung erfüllt die grundlegenden CRUD-Anforderungen. Für einen produktiven Einsatz sollten jedoch einige Punkte weiterentwickelt werden.

Erstens sollte `.env` in `.gitignore` ergänzt werden, damit Zugangsdaten nicht versehentlich versioniert werden. Zweitens sollte die Fehlerbehandlung bei ungültigen MongoDB-IDs verbessert werden. Der Controller erstellt bei `PUT` und `DELETE` direkt eine `ObjectId`; eine formal ungültige ID führt dadurch in den allgemeinen Fehlerpfad und kann als `500` erscheinen, obwohl eigentlich eine `400`-Antwort geeigneter wäre.

Außerdem sollte eine automatisierte Test-Suite eingerichtet und das npm-Skript `test` entsprechend angepasst werden. Für die API wären zusätzlich Tests für ungültige IDs, leere Namen, leere Zutatenlisten, nicht vorhandene Rezepte und Datenbankfehler sinnvoll.

In `package.json` sind neben `mongodb` auch `mongoose` und das Paket `mangodb` eingetragen. Der gelesene Anwendungscode verwendet den nativen `mongodb`-Treiber, aber weder `mongoose` noch `mangodb`. Vor einer produktiven Veröffentlichung sollte geprüft werden, ob die ungenutzten beziehungsweise vermutlich versehentlich eingetragenen Abhängigkeiten entfernt werden können.

Weitere sinnvolle Ausbaustufen sind eine zentrale Fehler-Middleware, strukturierte Protokollierung, eine Begrenzung der Request-Größe, ein genaueres CORS-Konzept, Pagination für viele Rezepte sowie eine Authentifizierung und Autorisierung für geschützte Rezeptdaten.

## Lizenz und Projektstatus

In `package.json` ist derzeit die Lizenz `ISC` eingetragen. Der Projektstatus entspricht einer funktionsfähigen Entwicklungsbasis für ein Rezept-Backend. Vor einer Veröffentlichung oder einem produktiven Deployment sollten insbesondere Sicherheit, automatisierte Tests und die Konfiguration der Datenbankzugänge weiter geprüft werden.

## Autor

**Autor:** `<DEIN NAME>`  
**Projekt:** MeinRezepteBackend  
**Version:** 1.0.0

## Referenzen

[1]: https://nodejs.org/docs/latest/api/ "Node.js-Dokumentation"
[2]: https://expressjs.com/ "Express-Dokumentation"
[3]: https://www.mongodb.com/docs/drivers/node/current/ "MongoDB Node.js Driver-Dokumentation"
[4]: https://www.npmjs.com/package/dotenv "dotenv auf npm"
[5]: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS "MDN: Cross-Origin Resource Sharing"
