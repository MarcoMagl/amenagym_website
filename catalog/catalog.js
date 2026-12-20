// Catalogue : recherche + filtres par série / catégorie
(function () {
  const grid = document.getElementById('cat-grid');
  const searchInput = document.getElementById('cat-search-input');
  const clearBtn = document.getElementById('cat-clear');
  const facetsEl = document.getElementById('cat-facets');
  const countEl = document.getElementById('cat-count');
  if (grid) {

  const cards = Array.from(grid.querySelectorAll('.cat-card'));
  const facetKey = grid.closest('body').dataset.kind === 'cardio' ? 'cat_fr' : 'series';

  // --- Facettes (séries / catégories) avec comptage ---
  // Uniquement sur la page cardio ; masqué sur machines pour l'instant.
  const lang = document.body.dataset.lang || 'fr';
  const UNIT = lang === 'fr' ? 'appareil' : 'product';
  const ALL = lang === 'fr' ? 'Tous' : 'All';
  const HUMAN = {
    fr: { autre:'Autre', 'tapis de course':'Tapis de course', elliptique:'Elliptique', rameur:'Rameur', climber:'Climber', reformer:'Reformer', curve:'Curve', 'vélo droit':'Vélo droit', 'vélo allongé':'Vélo allongé', stepper:'Stepper' },
    en: { autre:'Other', 'tapis de course':'Treadmill', elliptique:'Elliptical', rameur:'Rower', climber:'Climber', reformer:'Reformer', curve:'Curve trainer', 'vélo droit':'Upright bike', 'vélo allongé':'Recumbent bike', stepper:'Stepper' }
  };
  const labelFor = key => key === 'all' ? ALL : ((HUMAN[lang][key]) || key.toUpperCase());

  let activeFacet = 'all';
  if (facetsEl) {
    const counts = {};
    cards.forEach(c => {
      const f = c.dataset.facet || 'autre';
      counts[f] = (counts[f] || 0) + 1;
    });
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);

    function facetChip(key, n, active) {
      const btn = document.createElement('button');
      btn.className = 'cat-facet' + (active ? ' is-active' : '');
      btn.type = 'button';
      btn.dataset.facet = key;
      btn.innerHTML = `<span>${labelFor(key)}</span><em>${n}</em>`;
      btn.addEventListener('click', () => {
        activeFacet = key;
        document.querySelectorAll('.cat-facet').forEach(b => b.classList.toggle('is-active', b === btn));
        applyFilters();
      });
      return btn;
    }

    facetsEl.appendChild(facetChip('all', cards.length, true));
    entries.forEach(([k, n]) => facetsEl.appendChild(facetChip(k, n, false)));
  }

  // --- Filtrage ---
  function normalize(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  function applyFilters() {
    const q = normalize(searchInput.value);
    let visible = 0;
    cards.forEach(c => {
      const matchFacet = activeFacet === 'all' || c.dataset.facet === activeFacet;
      const matchQ = !q || normalize(c.dataset.terms).indexOf(q) !== -1;
      const show = matchFacet && matchQ;
      c.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (countEl) countEl.textContent = visible + ' ' + UNIT + (visible > 1 ? 's' : '');
    if (clearBtn) clearBtn.hidden = q === '';
  }

  searchInput.addEventListener('input', applyFilters);
  if (clearBtn) clearBtn.addEventListener('click', () => { searchInput.value = ''; clearBtn.hidden = true; applyFilters(); searchInput.focus(); });

  applyFilters();
  }

  // --- Menu mobile (identique au site) ---
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('is-solid', window.scrollY > 60);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();
