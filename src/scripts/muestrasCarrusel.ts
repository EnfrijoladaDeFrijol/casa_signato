export function iniciarMuestrasCarrusel(raiz: HTMLElement): void {
  const pista = raiz.querySelector<HTMLElement>('[data-carrusel-track]');
  const slides = Array.from(raiz.querySelectorAll<HTMLElement>('[data-slide]'));
  const tabs = Array.from(raiz.querySelectorAll<HTMLButtonElement>('[data-filtro-cat]'));
  const btnPrev = raiz.querySelector<HTMLButtonElement>('[data-carrusel-prev]');
  const btnNext = raiz.querySelector<HTMLButtonElement>('[data-carrusel-next]');
  const ctaTitulo = raiz.querySelector<HTMLElement>('[data-cta-titulo]');
  const ctaMeta = raiz.querySelector<HTMLElement>('[data-cta-meta]');
  const ctaLink = raiz.querySelector<HTMLAnchorElement>('[data-cta-link]');

  if (!pista || slides.length === 0) return;

  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activo: HTMLElement | null = null;
  let rafId = 0;

  // Geometría en caché para evitar lecturas de layout (offsetLeft/offsetWidth) en cada frame de scroll táctil
  let visiblesCache: HTMLElement[] = [];
  let centrosCache: number[] = [];
  let mitadPistaCache = 0;
  let maxScrollCache = 0;

  const medirGeometria = (): void => {
    visiblesCache = slides.filter((slide) => !slide.hidden);
    const anchoPista = pista.clientWidth;
    mitadPistaCache = anchoPista / 2;
    maxScrollCache = Math.max(0, pista.scrollWidth - anchoPista);
    centrosCache = visiblesCache.map(
      (slide) => slide.offsetLeft + slide.offsetWidth / 2,
    );
  };

  const calcularScrollCentro = (slide: HTMLElement): number => {
    const idx = visiblesCache.indexOf(slide);
    if (idx !== -1 && mitadPistaCache > 0) {
      const destino = centrosCache[idx] - mitadPistaCache;
      return Math.max(0, Math.min(maxScrollCache, destino));
    }
    const maxScroll = Math.max(0, pista.scrollWidth - pista.clientWidth);
    const destino = slide.offsetLeft - (pista.clientWidth - slide.offsetWidth) / 2;
    return Math.max(0, Math.min(maxScroll, destino));
  };

  const sincronizarFlechas = (): void => {
    const mostrar = visiblesCache.length > 1;
    const indice = activo ? visiblesCache.indexOf(activo) : 0;

    if (btnPrev) {
      btnPrev.hidden = !mostrar;
      btnPrev.disabled = indice <= 0;
    }
    if (btnNext) {
      btnNext.hidden = !mostrar;
      btnNext.disabled = indice >= visiblesCache.length - 1;
    }
  };

  const aplicarActivo = (candidato: HTMLElement | null): void => {
    if (!candidato || candidato.hidden) {
      candidato = visiblesCache[0] ?? null;
    }
    if (!candidato) return;

    if (activo && activo !== candidato) {
      activo.dataset.active = 'false';
    }
    if (candidato.dataset.active !== 'true') {
      candidato.dataset.active = 'true';
    }
    activo = candidato;

    if (ctaTitulo) ctaTitulo.textContent = candidato.dataset.titulo ?? '';
    if (ctaMeta) ctaMeta.textContent = candidato.dataset.meta ?? '';
    if (ctaLink && candidato.dataset.href) ctaLink.href = candidato.dataset.href;

    sincronizarFlechas();
  };

  const detectarSlideCentral = (): HTMLElement | null => {
    const total = visiblesCache.length;
    if (total === 0) return null;

    const centroPista = pista.scrollLeft + mitadPistaCache;
    let masCercano = visiblesCache[0];
    let menorDistancia = Infinity;

    for (let i = 0; i < total; i++) {
      const distancia = Math.abs(centrosCache[i] - centroPista);
      if (distancia < menorDistancia) {
        menorDistancia = distancia;
        masCercano = visiblesCache[i];
      }
    }

    return masCercano;
  };

  const irASlide = (slide: HTMLElement, suave: boolean): void => {
    aplicarActivo(slide);
    const left = calcularScrollCentro(slide);
    if (suave && !reducirMovimiento) {
      pista.scrollTo({ left, behavior: 'smooth' });
    } else {
      pista.scrollLeft = left;
    }
  };

  const aplicarFiltro = (categoria: string): void => {
    for (const tab of tabs) {
      const seleccionado = tab.dataset.filtroCat === categoria;
      tab.setAttribute('aria-selected', seleccionado ? 'true' : 'false');
    }

    for (const slide of slides) {
      const coincide = categoria === 'todas' || slide.dataset.categoria === categoria;
      slide.hidden = !coincide;
      slide.dataset.active = 'false';
    }
    activo = null;

    medirGeometria();
    const indiceDestino = visiblesCache.length >= 3 ? 1 : 0;
    const objetivo = visiblesCache[indiceDestino] ?? visiblesCache[0];
    if (!objetivo) return;

    aplicarActivo(objetivo);
    pista.scrollLeft = calcularScrollCentro(objetivo);
    window.requestAnimationFrame(() => {
      medirGeometria();
      pista.scrollLeft = calcularScrollCentro(objetivo);
    });
  };

  pista.addEventListener(
    'scroll',
    () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const central = detectarSlideCentral();
        if (central && central !== activo) {
          aplicarActivo(central);
        }
      });
    },
    { passive: true },
  );

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => {
      medirGeometria();
    });
    ro.observe(pista);
  } else {
    window.addEventListener('resize', medirGeometria, { passive: true });
  }

  slides.forEach((slide) => {
    const enlace = slide.querySelector<HTMLAnchorElement>('[data-phone-link]');
    enlace?.addEventListener('click', (evento) => {
      if (slide.dataset.active !== 'true') {
        evento.preventDefault();
        irASlide(slide, true);
      }
    });
  });

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.filtroCat ?? 'todas';
      aplicarFiltro(cat);
    });
  });

  btnPrev?.addEventListener('click', () => {
    const indice = activo ? visiblesCache.indexOf(activo) : 0;
    if (indice > 0) irASlide(visiblesCache[indice - 1], true);
  });

  btnNext?.addEventListener('click', () => {
    const indice = activo ? visiblesCache.indexOf(activo) : 0;
    if (indice < visiblesCache.length - 1) irASlide(visiblesCache[indice + 1], true);
  });

  for (const slide of slides) {
    slide.dataset.active = 'false';
  }
  medirGeometria();
  const inicial =
    visiblesCache[visiblesCache.length >= 3 ? 1 : 0] ?? visiblesCache[0];
  if (inicial) {
    aplicarActivo(inicial);
    pista.scrollLeft = calcularScrollCentro(inicial);
  }
}
