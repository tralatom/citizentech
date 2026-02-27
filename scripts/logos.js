async function renderMarquee(marquee) {
  const jsonPath = marquee.dataset.logosSrc || 'assets/images/logos/logos.json';

  const response = await fetch(jsonPath, { cache: 'no-store' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const logos = await response.json();
  if (!Array.isArray(logos) || logos.length === 0) return;

  const makeTrack = (items, hidden) => {
    const track = document.createElement('div');
    track.className = 'logo-track';
    if (hidden) track.setAttribute('aria-hidden', 'true');

    items.forEach((logo) => {
      const item = document.createElement('span');
      item.className = 'logo-item';

      const img = document.createElement('img');
      img.src = logo.src;
      img.alt = hidden ? '' : logo.alt || 'Logo partenaire';
      img.loading = 'lazy';

      const scale = Number(logo.scale);
      if (!Number.isNaN(scale) && scale > 0) {
        img.style.setProperty('--logo-scale', String(scale));
      }

      item.appendChild(img);
      track.appendChild(item);
    });

    return track;
  };

  marquee.innerHTML = '';
  marquee.appendChild(makeTrack(logos, false));
  marquee.appendChild(makeTrack(logos, true));
}

async function renderLogos() {
  const marquees = document.querySelectorAll('.logo-marquee[data-logos-src]');
  if (marquees.length === 0) return;

  for (const marquee of marquees) {
    try {
      await renderMarquee(marquee);
    } catch (error) {
      console.error('Erreur de chargement des logos:', error);
    }
  }
}

renderLogos();
