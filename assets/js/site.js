// Menu mobile : se referme après un clic ou avec Échap
const menu = document.querySelector('.nav-mobile');
menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') menu.open = false; });

// Filtres de la page Projets
const filtres = document.querySelector('.filtres');
if (filtres) {
  const boutons = [...filtres.querySelectorAll('button')];
  const projets = [...document.querySelectorAll('.catalogue .projet')];
  const compte = document.getElementById('compte');
  const appliquer = (filtre) => {
    let n = 0;
    for (const p of projets) {
      const visible = !filtre || p.dataset.cat.split('|').includes(filtre);
      p.hidden = !visible;
      if (visible) n += 1;
    }
    for (const b of boutons) b.setAttribute('aria-pressed', String(b.dataset.filtre === filtre));
    compte.textContent = n > 1 ? `${n} projets` : `${n} projet`;
  };
  filtres.hidden = false;
  filtres.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    appliquer(b.dataset.filtre);
    history.replaceState(null, '', b.dataset.filtre ? `?filtre=${encodeURIComponent(b.dataset.filtre)}` : location.pathname);
  });
  const demande = new URLSearchParams(location.search).get('filtre');
  if (boutons.some((b) => b.dataset.filtre === demande)) appliquer(demande);
}

// Galerie : agrandir une image, passer à la suivante, fermer
const vignettes = [...document.querySelectorAll('[data-zoom]')];
if (vignettes.length) {
  const boite = document.createElement('dialog');
  boite.className = 'zoom';
  boite.setAttribute('aria-label', 'Image agrandie');
  boite.innerHTML = '<img alt=""><div class="zoom-actions"><button type="button" data-pas="-1">Précédente</button><button type="button" data-pas="1">Suivante</button><button type="button" data-fermer>Fermer</button></div>';
  document.body.append(boite);
  const image = boite.querySelector('img');
  let index = 0;
  const montrer = (i) => {
    index = (i + vignettes.length) % vignettes.length;
    const vignette = vignettes[index];
    // Un document à plusieurs pages se lit en faisant défiler
    boite.classList.toggle('document', vignette.dataset.zoom === 'document');
    image.src = vignette.href;
    image.alt = vignette.dataset.alt || vignette.querySelector('img').alt;
    boite.scrollTop = 0;
  };
  vignettes.forEach((v, i) => v.addEventListener('click', (e) => { e.preventDefault(); montrer(i); boite.showModal(); boite.scrollTop = 0; }));
  boite.addEventListener('click', (e) => {
    const pas = e.target.dataset.pas;
    if (pas) montrer(index + Number(pas));
    else if (e.target !== image) boite.close();
  });
  boite.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') montrer(index + 1);
    if (e.key === 'ArrowLeft') montrer(index - 1);
  });
}
