/**
 * Intricate Bento-Card Visualizers & Cybernetic Hardware Animations
 * 1. Neural Coprocessor Signal Bus with animated SVG bezier pulse packets
 * 2. Harmonic Multi-Waveform Canvas (60FPS audio/kinematics DSP)
 * 3. Tactile 3D Keycap matrix interactions
 * 4. 4-Wheel Mecanum Force Vector Kinematics Visualizer
 */
(function () {
  'use strict';

  // --- 1. Harmonic Multi-Waveform Canvas ---
  function initHarmonicWaveforms() {
    var canvases = document.querySelectorAll('.harmonic-waveform-canvas');
    if (!canvases.length) return;

    canvases.forEach(function (canvas) {
      var ctx = canvas.getContext('2d');
      if (!ctx) return;

      var width = (canvas.width = canvas.offsetWidth || 300);
      var height = (canvas.height = canvas.offsetHeight || 90);

      var phase = 0;
      var isVisible = true;

      // Handle resize
      window.addEventListener('resize', function () {
        width = canvas.width = canvas.offsetWidth || 300;
        height = canvas.height = canvas.offsetHeight || 90;
      }, { passive: true });

      // Pause when out of view to save CPU
      if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(function (entries) {
          isVisible = entries[0].isIntersecting;
        }, { threshold: 0.1 });
        obs.observe(canvas);
      }

      function draw() {
        if (!isVisible) {
          requestAnimationFrame(draw);
          return;
        }

        ctx.clearRect(0, 0, width, height);

        // Draw background grid lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.lineWidth = 1;
        var step = 20;
        for (var x = 0; x < width; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (var y = 0; y < height; y += step) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }

        var midY = height / 2;

        // Wave 1: Primary Cyan Signal (Audio Stream)
        ctx.beginPath();
        var grad1 = ctx.createLinearGradient(0, 0, width, 0);
        grad1.addColorStop(0, '#00f0ff');
        grad1.addColorStop(0.5, '#7000ff');
        grad1.addColorStop(1, '#00ff88');
        ctx.strokeStyle = grad1;
        ctx.lineWidth = 2;
        ctx.shadowColor = 'rgba(0, 240, 255, 0.6)';
        ctx.shadowBlur = 8;

        for (var i = 0; i < width; i++) {
          var y1 = midY + Math.sin(i * 0.035 + phase) * 22 * Math.sin(i * 0.008 + phase * 0.5);
          if (i === 0) ctx.moveTo(i, y1);
          else ctx.lineTo(i, y1);
        }
        ctx.stroke();

        // Wave 2: Harmonic Violet Wave (Kinematics feedback)
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.65)';
        ctx.lineWidth = 1.5;
        ctx.shadowColor = 'rgba(168, 85, 247, 0.5)';
        ctx.shadowBlur = 5;

        for (var j = 0; j < width; j++) {
          var y2 = midY + Math.cos(j * 0.025 - phase * 0.8) * 16 * Math.sin(j * 0.012 + phase * 0.3);
          if (j === 0) ctx.moveTo(j, y2);
          else ctx.lineTo(j, y2);
        }
        ctx.stroke();

        // Reset shadow
        ctx.shadowBlur = 0;

        phase += 0.04;
        requestAnimationFrame(draw);
      }

      draw();
    });
  }

  // --- 2. Interactive Tactile Keycaps ---
  function initKeycaps() {
    var keycaps = document.querySelectorAll('.tactile-keycap');
    if (!keycaps.length) return;

    keycaps.forEach(function (kc) {
      kc.addEventListener('click', function () {
        keycaps.forEach(function (k) { k.classList.remove('active-key'); });
        kc.classList.add('active-key');

        var targetSpec = kc.getAttribute('data-spec');
        var specDisplay = document.getElementById('bentoSpecReadout');
        if (specDisplay && targetSpec) {
          specDisplay.textContent = targetSpec;
          specDisplay.style.color = '#00f0ff';
        }
      });
    });
  }

  // --- 3. Neural Coprocessor SVG Packet Animation ---
  function initNeuralBusPackets() {
    var containers = document.querySelectorAll('.neural-bus-container');
    if (!containers.length) return;

    containers.forEach(function (cont) {
      var svg = cont.querySelector('.neural-bus-svg');
      if (!svg) return;

      var paths = svg.querySelectorAll('.signal-flow-path');
      if (!paths.length) return;

      // Create glowing packets moving along each path
      paths.forEach(function (path, idx) {
        var len = path.getTotalLength();
        if (len <= 0) return;

        var circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('r', '3.5');
        circle.setAttribute('class', 'signal-flow-packet');
        circle.setAttribute('fill', idx % 2 === 0 ? '#00f0ff' : '#a855f7');
        svg.appendChild(circle);

        var progress = (idx * 0.25) % 1;
        var speed = 0.005 + (idx % 3) * 0.002;

        function animatePacket() {
          progress += speed;
          if (progress > 1) progress = 0;

          var pt = path.getPointAtLength(progress * len);
          circle.setAttribute('cx', pt.x.toString());
          circle.setAttribute('cy', pt.y.toString());

          requestAnimationFrame(animatePacket);
        }

        animatePacket();
      });
    });
  }

  // --- 4. Mecanum Force Vector Kinematics Visualizer ---
  function initMecanumKinematicsDiagrams() {
    var diagrams = document.querySelectorAll('.kinematics-force-visual');
    if (!diagrams.length) return;

    diagrams.forEach(function (diag) {
      // Build dynamic SVG vector schematic
      diag.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <defs>',
        '    <marker id="arrowCyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">',
        '      <path d="M0,0 L0,6 L6,3 z" fill="#00f0ff" />',
        '    </marker>',
        '    <marker id="arrowEmerald" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">',
        '      <path d="M0,0 L0,6 L6,3 z" fill="#10b981" />',
        '    </marker>',
        '    <marker id="arrowPurple" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">',
        '      <path d="M0,0 L0,6 L6,3 z" fill="#a855f7" />',
        '    </marker>',
        '  </defs>',
        '  <!-- Chassis Outline -->',
        '  <rect x="130" y="30" width="140" height="110" rx="10" fill="rgba(14,24,48,0.7)" stroke="rgba(0,240,255,0.4)" stroke-width="1.5" />',
        '  <line x1="200" y1="30" x2="200" y2="140" stroke="rgba(255,255,255,0.15)" stroke-dasharray="3 3" />',
        '  <line x1="130" y1="85" x2="270" y2="85" stroke="rgba(255,255,255,0.15)" stroke-dasharray="3 3" />',
        '  <circle cx="200" cy="85" r="4" fill="#00f0ff" />',
        '  <!-- 4 Mecanum Wheels with 45° Rollers -->',
        '  <!-- Front-Left (FL) -->',
        '  <rect x="95" y="24" width="30" height="42" rx="4" fill="#0b1329" stroke="#00f0ff" stroke-width="1.2" />',
        '  <line x1="97" y1="30" x2="123" y2="58" stroke="rgba(0,240,255,0.7)" stroke-width="1.5" />',
        '  <line x1="95" y1="45" x2="65" y2="15" stroke="#10b981" stroke-width="2" marker-end="url(#arrowEmerald)" />',
        '  <!-- Front-Right (FR) -->',
        '  <rect x="275" y="24" width="30" height="42" rx="4" fill="#0b1329" stroke="#00f0ff" stroke-width="1.2" />',
        '  <line x1="303" y1="30" x2="277" y2="58" stroke="rgba(0,240,255,0.7)" stroke-width="1.5" />',
        '  <line x1="305" y1="45" x2="335" y2="15" stroke="#10b981" stroke-width="2" marker-end="url(#arrowEmerald)" />',
        '  <!-- Rear-Left (RL) -->',
        '  <rect x="95" y="104" width="30" height="42" rx="4" fill="#0b1329" stroke="#00f0ff" stroke-width="1.2" />',
        '  <line x1="123" y1="110" x2="97" y2="138" stroke="rgba(0,240,255,0.7)" stroke-width="1.5" />',
        '  <line x1="95" y1="125" x2="65" y2="155" stroke="#a855f7" stroke-width="2" marker-end="url(#arrowPurple)" />',
        '  <!-- Rear-Right (RR) -->',
        '  <rect x="275" y="104" width="30" height="42" rx="4" fill="#0b1329" stroke="#00f0ff" stroke-width="1.2" />',
        '  <line x1="277" y1="110" x2="303" y2="138" stroke="rgba(0,240,255,0.7)" stroke-width="1.5" />',
        '  <line x1="305" y1="125" x2="335" y2="155" stroke="#a855f7" stroke-width="2" marker-end="url(#arrowPurple)" />',
        '  <!-- Velocity Vector at Center of Gravity -->',
        '  <line x1="200" y1="85" x2="200" y2="45" stroke="#00f0ff" stroke-width="2.5" marker-end="url(#arrowCyan)" />',
        '  <!-- HUD Annotations -->',
        '  <text x="200" y="20" font-family="monospace" font-size="9" fill="#00f0ff" text-anchor="middle">v_x = R/4 (w1 + w2 + w3 + w4)</text>',
        '  <text x="20" y="32" font-family="monospace" font-size="8.5" fill="#10b981">F_FL [45°]</text>',
        '  <text x="380" y="32" font-family="monospace" font-size="8.5" fill="#10b981" text-anchor="end">F_FR [135°]</text>',
        '  <text x="20" y="148" font-family="monospace" font-size="8.5" fill="#a855f7">F_RL [225°]</text>',
        '  <text x="380" y="148" font-family="monospace" font-size="8.5" fill="#a855f7" text-anchor="end">F_RR [315°]</text>',
        '  <text x="200" y="162" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="middle">COULOMB BREAKPOINT: dutyCycle &gt; minDuty (18%)</text>',
        '</svg>'
      ].join('');
    });
  }

  function initAll() {
    initHarmonicWaveforms();
    initKeycaps();
    initNeuralBusPackets();
    initMecanumKinematicsDiagrams();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
