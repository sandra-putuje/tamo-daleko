// sejseli-sledeca.js
(function() {
  const scriptTag = document.currentScript;
  if (!scriptTag || !scriptTag.parentNode) return;

  const listaJSON = localStorage.getItem('sejseliList');
  if (!listaJSON) return;

  let lista;
  try {
    lista = JSON.parse(listaJSON);
  } catch (e) {
    return;
  }

  if (!Array.isArray(lista) || lista.length < 2) return;

  function samoFajl(putanja) {
    return decodeURIComponent(putanja || '')
      .split('#')[0]
      .split('?')[0]
      .split('/')
      .pop()
      .trim()
      .toLowerCase();
  }

  const trenutniFajl = samoFajl(window.location.pathname);
  if (!trenutniFajl) return;

  const idx = lista.findIndex(p => p && samoFajl(p.fajl) === trenutniFajl);
  if (idx === -1) return;

  // Pronađi sledeći element koji je drugi .html fajl
  let sledeci = null;
  for (let korak = 1; korak < lista.length; korak++) {
    const kandidat = lista[(idx + korak) % lista.length];
    const kandidatFajl = samoFajl(kandidat?.fajl);
    if (
      kandidat &&
      kandidat.fajl &&
      kandidat.ime &&
      kandidatFajl.endsWith('.html') &&
      kandidatFajl !== trenutniFajl
    ) {
      sledeci = kandidat;
      break;
    }
  }

  if (!sledeci) return;

  const div = document.createElement('div');

  const p = document.createElement('p');
  p.style.marginTop = '3rem';
  p.style.marginBottom = '0.5em';
  p.textContent = '📖 Sledeća priča:';

  const a = document.createElement('a');
  a.href = sledeci.fajl;
  a.style.textDecoration = 'underline';
  a.style.fontWeight = 'bold';
  a.style.color = '#006699';
  a.textContent = sledeci.ime;

  div.appendChild(p);
  div.appendChild(a);

  scriptTag.parentNode.insertBefore(div, scriptTag);
})();

function ocistiPutanju(putanja) {
  return decodeURIComponent(putanja || '')
    .split('#')[0]
    .split('?')[0]
    .split('/')
    .pop()
    .toLowerCase();
}