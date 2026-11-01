/**
 * Dynamic Top Reading & Scroll Progress HUD Slider
 * Smooth scroll tracking, word-count time estimation, section spy, and interactive scrub.
 */
(function () {
  'use strict';

  function initTopReadingSlider() {
    if (document.getElementById('topReadingSlider')) return;

    // Create container
    var container = document.createElement('div');
    container.id = 'topReadingSlider';
    container.className = 'top-reading-slider-container';
    container.setAttribute('role', 'progressbar');
    container.setAttribute('aria-valuemin', '0');
    container.setAttribute('aria-valuemax', '100');
    container.setAttribute('aria-valuenow', '0');
    container.setAttribute('title', 'Scroll & Reading Progress (Click or drag to jump)');

    var track = document.createElement('div');
    track.className = 'top-reading-track';

    var fill = document.createElement('div');
    fill.id = 'topReadingFill';
    fill.className = 'top-reading-fill';

    var thumb = document.createElement('div');
    thumb.id = 'topReadingThumb';
    thumb.className = 'top-reading-thumb';

    track.appendChild(fill);
    track.appendChild(thumb);
    container.appendChild(track);

    // Floating HUD Pill
    var hud = document.createElement('div');
    hud.id = 'topReadingHud';
    hud.className = 'top-reading-hud-pill';
    hud.setAttribute('aria-live', 'polite');
    hud.innerHTML = [
      '<span class="hud-prog-dot"></span>',
      '<span class="hud-prog-val" id="hudProgVal">0%</span>',
      '<span class="hud-sep">•</span>',
      '<span class="hud-prog-time" id="hudProgTime">CALC...</span>',
      '<span class="hud-sep hud-sep-hide-mob">•</span>',
      '<span class="hud-prog-section hud-sep-hide-mob" id="hudProgSection">INTRO</span>'
    ].join('');

    document.body.appendChild(container);
    document.body.appendChild(hud);

    // Compute total word count for reading time estimation
    var totalWords = 0;
    var contentEl = document.querySelector('.megaseries-content') ||
                     document.querySelector('.bio-manifesto') ||
                     document.querySelector('.main-content') ||
                     document.querySelector('main') ||
                     document.body;

    if (contentEl) {
      var text = contentEl.innerText || contentEl.textContent || '';
      var words = text.trim().split(/\s+/).filter(Boolean);
      totalWords = words.length;
    }
    // Assume average 200 words per minute reading speed
    var totalMinutes = Math.max(1, Math.round(totalWords / 200));

    var hudVal = document.getElementById('hudProgVal');
    var hudTime = document.getElementById('hudProgTime');
    var hudSection = document.getElementById('hudProgSection');

    // Section heads for scroll-spy
    var trackedHeadings = [];
    function scanHeadings() {
      trackedHeadings = Array.from(document.querySelectorAll(
        '.megaseries-content h1, .megaseries-content h2, .megaseries-content h3, .mini-chapter-section, .bio-section-title, .section-panel h2, .section-panel h3, .card-title-text, .flagship-hero-title, .home-articles-title'
      )).filter(function (el) {
        return el.offsetWidth > 0 || el.offsetHeight > 0;
      });
    }
    scanHeadings();

    var isTicking = false;

    function updateProgress() {
      var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      var docHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      ) - window.innerHeight;

      if (docHeight <= 0) docHeight = 1;

      var fraction = Math.min(1, Math.max(0, scrollY / docHeight));
      var pct = Math.round(fraction * 100);

      fill.style.width = pct + '%';
      thumb.style.left = pct + '%';
      container.setAttribute('aria-valuenow', pct.toString());

      if (hudVal) hudVal.textContent = pct + '% READ';

      if (hudTime) {
        if (pct >= 99) {
          hudTime.textContent = 'DONE ✓';
          hudTime.style.color = '#10b981';
        } else {
          var remainingMin = Math.max(1, Math.round((1 - fraction) * totalMinutes));
          hudTime.textContent = '~' + remainingMin + ' MIN LEFT';
          hudTime.style.color = '#10b981';
        }
      }

      // Find current section
      if (hudSection && trackedHeadings.length > 0) {
        var currentTitle = '';
        for (var i = 0; i < trackedHeadings.length; i++) {
          var rect = trackedHeadings[i].getBoundingClientRect();
          if (rect.top <= 160) {
            currentTitle = (trackedHeadings[i].getAttribute('data-toc-title') ||
                            trackedHeadings[i].innerText ||
                            trackedHeadings[i].textContent || '').trim();
          } else {
            break;
          }
        }
        if (currentTitle) {
          hudSection.textContent = currentTitle.replace(/^[0-9.]+\s*/, '').slice(0, 32);
        } else {
          hudSection.textContent = 'OVERVIEW';
        }
      }

      if (hud) {
        if (scrollY < 50) {
          hud.style.opacity = '0';
          hud.style.pointerEvents = 'none';
          hud.style.transform = 'translateY(-6px)';
        } else {
          hud.style.opacity = '1';
          hud.style.pointerEvents = 'auto';
          hud.style.transform = 'translateY(0)';
        }
      }

      isTicking = false;
    }

    function onScroll() {
      if (!isTicking) {
        window.requestAnimationFrame(updateProgress);
        isTicking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () {
      scanHeadings();
      updateProgress();
    }, { passive: true });

    // Initial update
    updateProgress();

    // Click / drag scrubbing
    var isScrubbing = false;

    function scrubTo(e) {
      var rect = container.getBoundingClientRect();
      var clientX = e.clientX;
      if (e.touches && e.touches.length > 0) clientX = e.touches[0].clientX;
      var ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      var docHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      ) - window.innerHeight;
      var targetY = ratio * docHeight;

      window.scrollTo({
        top: targetY,
        behavior: isScrubbing ? 'auto' : 'smooth'
      });
    }

    container.addEventListener('mousedown', function (e) {
      isScrubbing = true;
      container.classList.add('scrubbing');
      scrubTo(e);
      e.preventDefault();
    });

    window.addEventListener('mousemove', function (e) {
      if (isScrubbing) {
        scrubTo(e);
      }
    });

    window.addEventListener('mouseup', function () {
      if (isScrubbing) {
        isScrubbing = false;
        container.classList.remove('scrubbing');
      }
    });

    // Touch support for mobile
    container.addEventListener('touchstart', function (e) {
      isScrubbing = true;
      container.classList.add('scrubbing');
      scrubTo(e);
    }, { passive: true });

    window.addEventListener('touchmove', function (e) {
      if (isScrubbing) {
        scrubTo(e);
      }
    }, { passive: true });

    window.addEventListener('touchend', function () {
      if (isScrubbing) {
        isScrubbing = false;
        container.classList.remove('scrubbing');
      }
    });

    // Clicking HUD pill smoothly scrolls back to top if near bottom, or opens quick jump
    hud.addEventListener('click', function () {
      var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (scrollY > 500) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        var firstSec = document.querySelector('.megaseries-content h2, .section-panel, .bio-section');
        if (firstSec) firstSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTopReadingSlider);
  } else {
    initTopReadingSlider();
  }
})();
