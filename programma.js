const statoProgramma = document.getElementById('stato-programma');
const listaEventi = document.getElementById('lista-eventi');

const URL_EVENTI_CSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQFHWJUzYlpxA46QIMnWO7-ZI_HmYGjJl4pjlVHt_nVPAm7NStju-kdUweDhJ8ln_GfdgRG9oInfDv2/pub?gid=516739580&single=true&output=csv';
const URL_SEDI_CSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQFHWJUzYlpxA46QIMnWO7-ZI_HmYGjJl4pjlVHt_nVPAm7NStju-kdUweDhJ8ln_GfdgRG9oInfDv2/pub?gid=1630281320&single=true&output=csv';

function formattaData(dataIso) {
  const data = new Date(`${dataIso.trim()}T00:00:00`);
  if (Number.isNaN(data.getTime())) {
    return dataIso;
  }
  const testo = new Intl.DateTimeFormat('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  }).format(data);
  return testo.charAt(0).toUpperCase() + testo.slice(1);
}

function creaSchedaEvento(evento, nomeSede) {
  const card = document.createElement('article');
  card.className = 'event-card';

  const img = document.createElement('img');
  img.src = evento.immagine;
  img.alt = evento.immagine_alt;
  img.width = 900;
  img.height = 600;

  const body = document.createElement('div');
  body.className = 'event-body';

  const meta = document.createElement('p');
  meta.className = 'event-meta';
  meta.textContent = `${formattaData(evento.data)} · ${evento.orario} · ${evento.categoria}`;

  const titolo = document.createElement('h3');
  titolo.textContent = evento.titolo;

  const descrizione = document.createElement('p');
  descrizione.textContent = evento.descrizione;

  const luogo = document.createElement('p');
  luogo.className = 'event-place';
  const etichettaSede = document.createElement('strong');
  etichettaSede.textContent = 'Sede: ';
  luogo.append(etichettaSede, document.createTextNode(nomeSede));

  body.append(meta, titolo, descrizione, luogo);
  card.append(img, body);
  return card;
}

async function scaricaCsv(url, colonnaAttesa) {
  const risposta = await fetch(url);
  if (!risposta.ok) {
    throw new Error('Impossibile leggere il foglio pubblicato.');
  }

  const testo = await risposta.text();
  const risultato = Papa.parse(testo, {
    header: true,
    skipEmptyLines: 'greedy'
  });

  const campi = risultato.meta.fields || [];
  if (!campi.includes(colonnaAttesa)) {
    throw new Error('Formato CSV non valido.');
  }

  return risultato.data;
}

async function caricaProgramma() {
  statoProgramma.textContent = 'Caricamento del programma in corso…';
  statoProgramma.hidden = false;
  listaEventi.replaceChildren();

  try {
    const [eventiGrezzi, sedi] = await Promise.all([
      scaricaCsv(URL_EVENTI_CSV, 'titolo'),
      scaricaCsv(URL_SEDI_CSV, 'nome')
    ]);

    const eventi = eventiGrezzi.filter(
      (evento) => evento.titolo && evento.titolo.trim() !== ''
    );

    if (eventi.length === 0) {
      statoProgramma.textContent = 'Al momento non ci sono eventi in programma.';
      return;
    }

    // Nei CSV id e sede_id sono sempre stringhe: li normalizziamo con trim().
    const sediPerId = new Map(
      sedi.map((sede) => [String(sede.id || '').trim(), sede])
    );

    const frammento = document.createDocumentFragment();
    for (const evento of eventi) {
      const idSede = String(evento.sede_id || '').trim();
      const sede = sediPerId.get(idSede);
      const nomeSede = sede && sede.nome ? sede.nome.trim() : 'Sede da definire';
      frammento.append(creaSchedaEvento(evento, nomeSede));
    }

    listaEventi.append(frammento);
    statoProgramma.hidden = true;
  } catch (errore) {
    statoProgramma.textContent = 'Impossibile caricare il programma. Riprova più tardi.';
  }
}

caricaProgramma();