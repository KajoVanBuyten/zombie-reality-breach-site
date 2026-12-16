# Website- und Kampagnenauswertung

Die sechs-stündliche Social-Media-Automation wurde auf Besitzerwunsch beendet. Dieses System ist Website-Tracking, kein Ersatz für plattformeigene Aufruf-, Kommentar- oder Like-Statistiken.

## Benutzung

`https://zombierealitybreach.com/tracking` öffnen, privaten Zugriffsschlüssel eingeben, Zeitraum wählen und **Auswertung laden**. Der Schlüssel bleibt im Arbeitsspeicher des Tabs; **Abmelden** entfernt Schlüssel und Bericht. Kein Schlüssel im Repository, JavaScript-Bundle, URL oder Browser-Speicher. CSV-Export und Kampagnenlink-Generator stehen bereit.

Erfasst werden ausschließlich eingewilligte Sitzungen: Seitenaufrufe, interne Navigation, externe Links, Kontakt-/Download-Klicks, Store- und Beta-Klicks nach Position (`store_click` seit dem Early-Access-Release, `beta_click` davor), aktive Zeit nach 15/60 sichtbaren Sekunden, Scrolltiefe 25/50/75/90 %, Trailerstart/-Position 25/50/75 %/-Ende, Sprachwechsel und generische Laufzeitfehler ohne Nachricht/Stack. Trailerposition kann durch Vorspulen erreicht werden. Eine Sitzung endet nach 30 Minuten ohne erfasste Aktivität oder spätestens nach 24 Stunden. Sitzungen sind keine eindeutigen Personen.

Quellen werden aus erlaubten UTM-Kennungen oder einer groben Referrer-Kategorie gewonnen. Die erste Quelle einer Sitzung bleibt erhalten. Keine vollständigen Referrer-URLs, Querystrings, IP-Adressen, Formulardaten, E-Mail-Adressen oder Spielkonten werden in der Analysedatenbank gespeichert. Kampagnenkennungen dürfen keine personenbezogenen Daten enthalten. Sprach-/Gerätekategorien können innerhalb einer Sitzung wechseln; entsprechende Teilmengen sind deshalb nicht immer addierbar.

**Store- und Beta-Klicks sind keine bestätigten Downloads oder Beta-Beitritte.** Im Bericht zählen beide zusammen („Store-/Beta-Klick“). Der fremde Meta-Kanal meldet Beitritte nicht an diese Website zurück. Spielaktivität kommt separat aus dem bestehenden Spiel-Telemetriesystem, die Installationen nur aggregiert (einzelne Runden siehe unten): meldende Installationen, erste Meldung/aktive Installation im Zeitraum und online in den letzten 150 Sekunden. Auch das sind keine eindeutigen Personen. Kein Abgleich mit Website-Sitzungen.

## Gespielte Runden (seit 25.11.2026)

`/tracking` zeigt unter **Gespielte Runden** eine Zusammenfassung je Modus und die letzten 500 Rundenmeldungen des Zeitraums; beides steht auch im CSV-Export. Quelle ist die Spiel-Datenbank (`live_rounds`, `worker/live.ts`), nur lesend und ohne Abgleich mit Website-Sitzungen. Die Installations-ID erscheint auf sechs Zeichen gekürzt.

- Neue Builds melden eine laufende Runde jede Minute (`open`) und ihr Ende (`over` alle am Boden, `left` verlassen, `restart`). Eine Runde ohne Meldung seit 150 Sekunden erscheint als abgebrochen.
- Ältere Builds (bis 26111623) melden nur das Ende (`closed`); wurde das Spiel mitten in der Runde geschlossen, fehlt die Runde.
- Development-Builds und eigene Testgeräte zählen mit. Koop-Runden zählen einmal (Gäste nicht), Zombies von allen Spielern.

## Kampagnenlinks ab jetzt verwenden

Im Generator einen eigenen `content`-Wert pro Beitrag setzen. Ohne markierte Links ist häufig nur eine grobe Quelle oder direkt/referral messbar. Bestehende Veröffentlichungen werden hierdurch nicht automatisch nachträglich zugeordnet.

| Kanal | source | medium | campaign | Beispiel content |
| --- | --- | --- | --- | --- |
| YouTube | youtube | organic-social | open-beta | bat-short-01 |
| TikTok | tiktok | organic-social | open-beta | bat-short-01 |
| Instagram | instagram | organic-social | open-beta | reel-01 |
| Reddit | reddit | community | open-beta | quest-post-01 |
| Discord | discord | community | open-beta | vr-server-01 |
| Creator-Einladung | creator-01 | creator | open-beta | invitation-01 |

Beispiel: `https://zombierealitybreach.com/?utm_source=youtube&utm_medium=organic-social&utm_campaign=open-beta&utm_content=bat-short-01`

## Datenschutz und Grenzen

Standard ist aus. Gleichwertige Zustimmung/Ablehnung, jederzeit widerrufbar über **Datenschutz-Einstellungen**. Entscheidung 180 Tage lokal; Sitzungskennung nur im Sitzungsspeicher. DNT/GPC schaltet Erfassung aus, bekannte Bots werden ignoriert. Kein Fingerprinting; Google Analytics siehe unten. Widerruf stoppt zukünftige Erfassung und verwirft ausstehende Ereignisse; zuvor gespeicherte Daten unterliegen weiter der 90-Tage-Löschung. Datenschutzerklärung auf `/datenschutz` aktualisiert.

Separate D1-Datenbank `zrb-site-analytics`, EU-Jurisdiktion, Binding `ANALYTICS_DB`. Tägliche Bereinigung um 03:17 UTC. Aufbewahrung 90 Tage. Signierte kurzlebige Sitzungstoken, Same-Origin-Prüfung, vorbereitete SQL-Anweisungen, Ereignis-/Pfad-Allowlist, Rate Limit 60 Anfragen/IP/Minute und Bereich, maximal 500 Ereignisse/Sitzung sowie atomarer Tagesdeckel von 10.000 Ereignissen. IP wird ausschließlich transient für Cloudflares Rate Limiting verwendet. Nach Tagesdeckel fehlen weitere Ereignisse; Budget ist im Bericht sichtbar. Cloudflare-Hosting-/Verbindungslogs sind eine separate bestehende Verarbeitung.

## Entwicklung und Betrieb

```powershell
npm run typecheck
npm run lint
npm run build
npx wrangler d1 migrations apply zrb-site-analytics --local
npx wrangler dev --ip 127.0.0.1 --port 8793 --var ANALYTICS_SECRET:local-analytics-signing-test-value --var ANALYTICS_ADMIN_KEY:local-analytics-admin-test-value
# In einem zweiten Terminal: ausschließlich gegen localhost, nie Produktionsdaten
node scripts/test-analytics.mjs
```

Neue Umgebung: ANALYTICS_SECRET und ANALYTICS_ADMIN_KEY jeweils kryptografisch zufällig erzeugen und über Wrangler-Secret-Eingabe setzen; niemals die obigen öffentlichen Lokaltestwerte produktiv verwenden. Beide Secrets sind unabhängig. Migration nur für `zrb-site-analytics` anwenden, dann `npx wrangler deploy --dry-run` und `npx wrangler deploy`. Die bestehende Spiel-Datenbank bleibt unverändert. `keep_vars` erhält bestehende Variablen. Vor Deployment muss die vorhandene private A3500X-GLB entsprechend DEPLOY.md vorhanden sein.

Schlüsselverlust: Admin-Schlüssel mit `wrangler secret put ANALYTICS_ADMIN_KEY` rotieren, Besitzerablage aktualisieren. Bei Sitzungsschlüssel-Rotation verfallen vorhandene Tokens, Clients fordern neue an. Rollback auf eine frühere Worker-Version benötigt keine Datenbanklöschung; Zustimmung bleibt für alte Versionen bedeutungslos. Bei dauerhafter Abschaltung Erfassung und Aufbewahrung gemeinsam planen.

Messdaten beginnen erst mit Inbetriebnahme. Frühere Website-Besuche lassen sich nicht rekonstruieren.

## Nachweis der Inbetriebnahme am 19.11.2026

- Worker-Version: `d4a3e899-3b11-4c86-8eba-a8f2d1d702cc`, Frontend `index-DANQY-zT.js`, beide Custom Domains veröffentlicht.
- TypeScript-Prüfung und Frontend-Build erfolgreich. ESLint ohne Fehler; eine vorhandene Fast-Refresh-Warnung in i18n und zwei Warnungen in generierten Wrangler-Typen.
- Lokale API-Integration: geschützter Bericht, Herkunft, fehlende Einwilligung, DNT/GPC, ungültige Tokens/Ereignisse, Wiederholungs-Deduplizierung, Aggregation und Entfernung privater URL-Inhalte geprüft.
- Originale SQL-Migration in isolierter In-Memory-Datenbank: 10.002 Einfügeversuche ergeben genau 10.000 gespeicherte Ereignisse und passenden Budgetzähler.
- Live: Bericht mit Schlüssel HTTP 200/Cache-Control no-store, ohne Schlüssel HTTP 401; bestehende Live-Statistik und private Quest-GLB weiter HTTP 200.
- Browserprüfung: Ablehnung, Zustimmung, späterer Widerruf und Statistikoberfläche. Live-Testkampagne ergab eine Sitzung, einen Trailerstart und einen Beta-Klick; nur diese drei eigenen Testereignisse danach entfernt. Tagesbudget enthält diese drei technischen Testschreibvorgänge, Besucherstatistik enthält sie nicht.
- Vorhandene Spielquelle meldete bei Inbetriebnahme drei Installationen und null online. Das ist ausdrücklich kein Nachweis der Anzahl der Meta-Beta-Mitglieder.
- Private Besitzerablage des Zugriffsschlüssels: `E:\KaMaStudios\Marketing\ZRB\WebsiteTracking\ZRB-Tracking-Zugang.json`; Datei mit eingeschränkter lokaler ACL, kein Schlüssel in Git.

## Google Analytics (seit 16.12.2026)

Zusätzlich zur eigenen Messung läuft Google Analytics 4: Konto „KaMa Studios“ (social@kamastudios.de, Konto 421204587), Property „Zombie Reality Breach“ (570538622), Mess-ID `G-W1LPPDNKST`, Ereignisdaten 14 Monate, Google Signals an, erweiterte Messung inkl. Seitenwechseln über den Browserverlauf. Code: `src/lib/ga.ts`. Einwilligungsmodus „Basis“: vor der Zustimmung lädt nichts von Google. „Nur Statistik“ = analytics_storage; „Alles erlauben“ = zusätzlich ad_storage, ad_user_data, ad_personalization und Google Signals. Widerruf setzt alles auf denied, `ga-disable-…` und löscht die _ga-Cookies. Unsere eigenen Ereignisse gehen gespiegelt an GA (`scroll` heißt dort `scroll_depth`, `page_view` kommt aus GAs Verlaufserkennung). DNT/GPC gilt weiter als Ablehnung; Brave sendet GPC von Haus aus, Brave-Besuche zählen also nie. Einwilligungsversion `2026-12-16-v2`.
