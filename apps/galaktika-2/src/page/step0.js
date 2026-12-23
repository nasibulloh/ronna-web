// one-time reveal: the O starts as a fully lit disc; the planet's shadow slides in from the lower right
        // and the light recedes round the edge to the thin rim, then rests. Reduced motion: resting state.
        (() => {
          const sh = document.getElementById('hm-sh'); if (!sh) return;
          if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          const A = [250, 160], B = [172, 82], D = 3600;
          const set = k => { const a = 1 - k; // arc in from the lower right, settling on the rim's resting offset
            const x = B[0] + (A[0] - B[0]) * a * a + 26 * Math.sin(Math.PI * a) * a, y = B[1] + (A[1] - B[1]) * a * a - 10 * Math.sin(Math.PI * a) * a;
            sh.setAttribute('cx', x.toFixed(2)); sh.setAttribute('cy', y.toFixed(2)); };
          set(0);
          const go = () => { const t0 = performance.now() + 700; const f = n => { const x = Math.max(0, Math.min(1, (n - t0) / D)); set(x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2); if (x < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
          document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true });
        })();
