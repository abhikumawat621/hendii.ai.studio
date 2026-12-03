export function initHendiiMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Scroll progress bar & sticky header elevation (passive, transform-only)
  const progressBar = document.getElementById('scroll-progress-bar');
  const header = document.getElementById('site-header');
  let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

  const onResizeMetrics = () => {
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  };
  window.addEventListener('resize', onResizeMetrics, { passive: true });

  const updateScrollUI = () => {
    const y = window.scrollY;
    if (progressBar) {
      const ratio = Math.min(1, Math.max(0, y / maxScroll));
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    if (header) {
      if (y > 12) header.classList.add('shadow-md', 'shadow-slate-900/5');
      else header.classList.remove('shadow-md', 'shadow-slate-900/5');
    }
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (prefersReduced) {
    return;
  }

  // 2. Hero word reveal using transform-only Web Animations API (keeps opacity 1 so LCP is instant)
  document.querySelectorAll<HTMLElement>('[data-split-reveal]').forEach((el) => {
    const words = el.querySelectorAll<HTMLElement>('.split-word');
    words.forEach((word, i) => {
      word.animate(
        [
          { transform: 'translate3d(0, 8px, 0)' },
          { transform: 'translate3d(0, 0, 0)' },
        ],
        {
          duration: 380,
          delay: Math.min(i * 28, 220),
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'backwards',
        }
      );
    });
  });

  // 3. Staggered below-the-fold reveals via IntersectionObserver (zero forced reflows)
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const group = entry.target as HTMLElement;
          const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
          const targets = items.length > 0 ? Array.from(items) : [group];
          targets.forEach((item, idx) => {
            item.animate(
              [
                { transform: 'translate3d(0, 18px, 0)', opacity: 0 },
                { transform: 'translate3d(0, 0, 0)', opacity: 1 },
              ],
              {
                duration: 480,
                delay: Math.min(idx * 55, 330),
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'backwards',
              }
            );
          });
          obs.unobserve(group);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );

    document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
      const rect = group.getBoundingClientRect();
      // Skip animating elements already above/inside initial viewport to avoid hiding LCP
      if (rect.top > window.innerHeight * 0.92) {
        revealObs.observe(group);
      }
    });

    // 4. SVG line draw on intersection
    const lineObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const path = entry.target as SVGGeometryElement;
          if (typeof path.getTotalLength === 'function') {
            const len = path.getTotalLength();
            path.animate(
              [
                { strokeDasharray: `${len}`, strokeDashoffset: len },
                { strokeDasharray: `${len}`, strokeDashoffset: 0 },
              ],
              { duration: 950, easing: 'ease-out', fill: 'forwards' }
            );
          }
          obs.unobserve(path);
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll<SVGGeometryElement>('.svg-line-draw').forEach((p) => lineObs.observe(p));

    // 5. Counters on intersection
    const counterObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const counter = entry.target as HTMLElement;
          const targetVal = Number(counter.dataset.counterTarget || '0');
          const suffix = counter.dataset.counterSuffix || '';
          const start = performance.now();
          const dur = 900;
          const step = (now: number) => {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            counter.textContent = `${Math.round(targetVal * eased)}${suffix}`;
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          obs.unobserve(counter);
        });
      },
      { threshold: 0.2 }
    );
    document.querySelectorAll<HTMLElement>('[data-counter-target]').forEach((c) => counterObs.observe(c));
  }

  // 6. Lazy-load GSAP ScrollTrigger ONLY if vertical timeline exists, and Lenis ONLY on desktop
  const timelineLine = document.getElementById('how-i-work-timeline-line');
  if (timelineLine || window.innerWidth >= 1024) {
    const runHeavyMotion = async () => {
      if (timelineLine) {
        const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        gsap.registerPlugin(ScrollTrigger);
        gsap.fromTo(
          timelineLine,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: 'top center',
            ease: 'none',
            scrollTrigger: {
              trigger: '#how-i-work-timeline',
              start: 'top 75%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }

      if (window.innerWidth >= 1024) {
        const { default: Lenis } = await import('lenis');
        const lenis = new Lenis({
          duration: 1.0,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });
        const raf = (time: number) => {
          lenis.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    };

    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => void runHeavyMotion(), { timeout: 1500 });
    } else {
      setTimeout(() => void runHeavyMotion(), 300);
    }
  }

  // 7. Pointer hover enhancements (desktop fine pointer only)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll<HTMLElement>('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.14;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });

    document.querySelectorAll<HTMLElement>('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translate3d(0, -3px, 0)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
      });
    });

    // On-demand cursor ring animation: wakes only when pointer moves and sleeps once converged
    const dot = document.getElementById('custom-cursor-dot');
    const ring = document.getElementById('custom-cursor-ring');
    if (dot && ring) {
      let cx = -100;
      let cy = -100;
      let rx = -100;
      let ry = -100;
      let rafRunning = false;

      const follow = () => {
        rx += (cx - rx) * 0.2;
        ry += (cy - ry) * 0.2;
        ring.style.transform = `translate3d(${rx - 14}px, ${ry - 14}px, 0)`;
        if (Math.abs(cx - rx) > 0.25 || Math.abs(cy - ry) > 0.25) {
          requestAnimationFrame(follow);
        } else {
          rafRunning = false;
        }
      };

      window.addEventListener(
        'pointermove',
        (e) => {
          if (e.pointerType !== 'mouse') return;
          cx = e.clientX;
          cy = e.clientY;
          dot.style.opacity = '1';
          ring.style.opacity = '1';
          dot.style.transform = `translate3d(${cx - 3}px, ${cy - 3}px, 0)`;
          if (!rafRunning) {
            rafRunning = true;
            requestAnimationFrame(follow);
          }
        },
        { passive: true }
      );
    }
  }
}
