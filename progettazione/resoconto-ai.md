## Sessione 4 — Programma dai dati e meteo da API

- Che cosa ho chiesto: ho fornito le istruzioni della consegna («Programma dai dati») insieme ai file attuali del sito (`index.html`, `info.html`, `programma.html`, `style.css`, `dati/eventi.json`, `dati/sedi.json`), chiedendo di proporre solo le modifiche strettamente necessarie.
- Che cosa ho usato:
  - completamento di `dati/sedi.json` (3 sedi) e `dati/eventi.json` (6 eventi collegati tramite `sede_id`);
  - creazione di `dati/SCHEMA.md` con scheda delle entità, chiave primaria, relazione 1:N e diagramma Mermaid;
  - sostituzione delle schede statiche in `programma.html` con caricamento dinamico via `fetch` in `programma.js` (stati di caricamento, elenco vuoto, errore di lettura e fallback «Sede da definire»);
  - aggiunta della sezione «Meteo a Torino adesso» in `info.html` e dello script `meteo.js` collegato all'API Open-Meteo (temperatura, vento, orario, citazione licenza CC BY 4.0, nota sul meteo attuale e gestione errori);
  - aggiunta delle sole regole CSS necessarie in `style.css`, lasciando invariato `index.html`.
- Come ho verificato: apertura del sito con Live Preview (su larghezza telefono e desktop) eseguendo in sequenza le 5 prove richieste: modifica del nome di una sede in `sedi.json`, svuotamento di `eventi.json` (`[]`), rinomina temporanea di `sedi.json`, inserimento di un `sede_id` inesistente e alterazione del parametro `temperature_2m` in `meteo.js` (verificando che galleria e mappa continuassero a funzionare).

## Sessione 5 — Dati da foglio di calcolo Google

- **Che cosa ho chiesto:** ho fornito le istruzioni della consegna («Dati da un foglio di calcolo»), chiedendo la conversione di `dati/eventi.json` e `dati/sedi.json` in CSV, le sole modifiche necessarie al codice per leggere i dati da Google Fogli tramite CSV, l'aggiornamento di `dati/SCHEMA.md` e questa voce di resoconto (escludendo la parte 4 facoltativa sulle notizie RSS).
- **Che cosa ho usato:**
  - creazione di `dati/eventi.csv` e `dati/sedi.csv` per l'importazione in Google Fogli;
  - aggiunta della libreria Papa Parse da CDN in `programma.html`;
  - aggiornamento di `programma.js` per scaricare e leggere i due indirizzi CSV pubblicati, gestendo `id` e `sede_id` come stringhe e mantenendo invariati stile, fallback «Sede da definire» e messaggi di stato/errore;
  - aggiornamento di `dati/SCHEMA.md` per documentare la nuova sorgente dati e l'aggiornamento diretto da foglio senza commit.
- **Che cosa ho modificato o scartato:** ho scartato l'intera sezione facoltativa 4 («Notizie da Torino» in `index.html`, `notizie.js` e relative regole CSS), lasciando invariati `index.html`, `info.html`, `meteo.js` e `style.css`. Ho inserito manualmente i miei due URL CSV pubblicati in `programma.js`. [Indica eventuali altre modifiche manuali fatte.]
- **Come ho verificato:** apertura del sito con Live Preview (su telefono e desktop) eseguendo una alla volta le prove richieste: modifica del nome di una sede sul foglio Google, inserimento di un `sede_id` inesistente, taglio temporaneo delle righe degli eventi lasciando l'intestazione, alterazione di un carattere nell'URL CSV degli eventi in `programma.js`, più controllo generale del resto del sito (meteo incluso).