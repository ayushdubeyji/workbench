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

  // --- 5. NEON SIMD 128-bit Vector Pipeline (Module 2) ---
  function initNeonSimdVisuals() {
    var els = document.querySelectorAll('.neon-simd-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <!-- Background HUD Grid -->',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(16,185,129,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#10b981" font-weight="700">ARMv8-A NEON SIMD // 128-BIT DUAL-ISSUE PIPELINE (60 FPS)</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">VMLAL.U8 • 16 BYTES/CLK</text>',
        '  <!-- 16-Lane Byte Register Grid -->',
        '  <g transform="translate(25, 42)">',
        '    <rect x="0" y="0" width="350" height="34" rx="4" fill="#050a16" stroke="rgba(0,240,255,0.4)" stroke-width="1" />',
        '    <text x="8" y="12" font-family="monospace" font-size="7.5" fill="#00f0ff">QUADWORD REG q0 [127:0]</text>',
        '    <!-- 16 Byte Lanes -->',
        '    <line x1="22" y1="16" x2="22" y2="34" stroke="rgba(255,255,255,0.1)" />',
        '    <line x1="44" y1="16" x2="44" y2="34" stroke="rgba(255,255,255,0.1)" />',
        '    <line x1="66" y1="16" x2="66" y2="34" stroke="rgba(255,255,255,0.1)" />',
        '    <line x1="88" y1="16" x2="88" y2="34" stroke="rgba(255,255,255,0.1)" />',
        '    <line x1="110" y1="16" x2="110" y2="34" stroke="rgba(0,240,255,0.4)" stroke-width="1.5" />',
        '    <line x1="132" y1="16" x2="132" y2="34" stroke="rgba(255,255,255,0.1)" />',
        '    <line x1="154" y1="16" x2="154" y2="34" stroke="rgba(255,255,255,0.1)" />',
        '    <line x1="175" y1="16" x2="175" y2="34" stroke="rgba(168,85,247,0.5)" stroke-width="1.5" />',
        '    <line x1="197" y1="16" x2="197" y2="34" stroke="rgba(255,255,255,0.1)" />',
        '    <line x1="219" y1="16" x2="219" y2="34" stroke="rgba(255,255,255,0.1)" />',
        '    <line x1="241" y1="16" x2="241" y2="34" stroke="rgba(255,255,255,0.1)" />',
        '    <line x1="263" y1="16" x2="263" y2="34" stroke="rgba(0,240,255,0.4)" stroke-width="1.5" />',
        '    <line x1="284" y1="16" x2="284" y2="34" stroke="rgba(255,255,255,0.1)" />',
        '    <line x1="306" y1="16" x2="306" y2="34" stroke="rgba(255,255,255,0.1)" />',
        '    <line x1="328" y1="16" x2="328" y2="34" stroke="rgba(255,255,255,0.1)" />',
        '    <text x="175" y="28" font-family="monospace" font-size="8" fill="#10b981" text-anchor="middle">B0 · B1 · B2 · B3 · B4 · B5 · B6 · B7 · B8 · B9 · B10 · B11 · B12 · B13 · B14 · B15</text>',
        '  </g>',
        '  <!-- SIMD Vector Execution ALU -->',
        '  <g transform="translate(25, 90)">',
        '    <path d="M40 0 L140 0 L150 18 L160 0 L260 0 L240 28 L60 28 Z" fill="rgba(16,185,129,0.15)" stroke="#10b981" stroke-width="1.2" />',
        '    <text x="150" y="20" font-family="monospace" font-size="8.5" fill="#00f0ff" font-weight="700" text-anchor="middle">PARALLEL LAPLACIAN 3x3 SIMD CONVOLUTION</text>',
        '  </g>',
        '  <!-- Output Edge Energy -->',
        '  <g transform="translate(25, 132)">',
        '    <rect x="0" y="0" width="350" height="20" rx="4" fill="#060c1c" stroke="rgba(168,85,247,0.3)" stroke-width="1" />',
        '    <rect x="2" y="2" width="280" height="16" rx="2" fill="url(#neonGradient)">',
        '      <animate attributeName="width" values="180;320;260;340;180" dur="2.5s" repeatCount="indefinite" />',
        '    </rect>',
        '    <text x="175" y="14" font-family="monospace" font-size="8" fill="#ffffff" font-weight="700" text-anchor="middle">ZERO-COPY SPSC RING BUFFER • LATENCY &lt; 8.2ms</text>',
        '  </g>',
        '  <defs>',
        '    <linearGradient id="neonGradient" x1="0" y1="0" x2="1" y2="0">',
        '      <stop offset="0%" stop-color="#10b981" stop-opacity="0.8" />',
        '      <stop offset="50%" stop-color="#00f0ff" stop-opacity="0.8" />',
        '      <stop offset="100%" stop-color="#a855f7" stop-opacity="0.8" />',
        '    </linearGradient>',
        '  </defs>',
        '</svg>'
      ].join('');
    });
  }

  // --- 6. Cyberdeck Dual-Xiaozhi Bus Architecture (Module 1) ---
  function initCyberdeckBusVisuals() {
    var els = document.querySelectorAll('.cyberdeck-bus-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(0,240,255,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#00f0ff" font-weight="700">DUAL-XIAOZHI HARDWARE BUS ARCHITECTURE</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">USB CDC • 921,600 BAUD</text>',
        '  <!-- Host Node (Pi 4B / Ubuntu) -->',
        '  <rect x="25" y="45" width="130" height="95" rx="6" fill="#0c1830" stroke="rgba(56,189,248,0.4)" stroke-width="1.2" />',
        '  <text x="90" y="66" font-family="monospace" font-size="8.5" fill="#38bdf8" font-weight="700" text-anchor="middle">UBUNTU HOST</text>',
        '  <text x="90" y="82" font-family="monospace" font-size="7.5" fill="#94a3b8" text-anchor="middle">Raspberry Pi 4B</text>',
        '  <text x="90" y="98" font-family="monospace" font-size="7" fill="#64748b" text-anchor="middle">FastAPI • C++20 Vision</text>',
        '  <text x="90" y="118" font-family="monospace" font-size="7.5" fill="#10b981" text-anchor="middle">● EVIOCGRAB ACTIVE</text>',
        '  <!-- Slave Node (ESP32-S3) -->',
        '  <rect x="245" y="45" width="130" height="95" rx="6" fill="#0c1830" stroke="rgba(168,85,247,0.4)" stroke-width="1.2" />',
        '  <text x="310" y="66" font-family="monospace" font-size="8.5" fill="#a855f7" font-weight="700" text-anchor="middle">ESP32-S3 FIRMWARE</text>',
        '  <text x="310" y="82" font-family="monospace" font-size="7.5" fill="#94a3b8" text-anchor="middle">Dual-Core 240MHz</text>',
        '  <text x="310" y="98" font-family="monospace" font-size="7" fill="#64748b" text-anchor="middle">FreeRTOS • LVGL 9</text>',
        '  <text x="310" y="118" font-family="monospace" font-size="7.5" fill="#00f0ff" text-anchor="middle">● HID TRIGGER READY</text>',
        '  <!-- High-Speed Interconnect Bus -->',
        '  <line x1="155" y1="75" x2="245" y2="75" stroke="#00f0ff" stroke-width="2" />',
        '  <line x1="155" y1="105" x2="245" y2="105" stroke="#a855f7" stroke-width="2" />',
        '  <circle cx="200" cy="75" r="3.5" fill="#00f0ff">',
        '    <animate attributeName="cx" values="160;240;160" dur="1.8s" repeatCount="indefinite" />',
        '  </circle>',
        '  <circle cx="200" cy="105" r="3.5" fill="#a855f7">',
        '    <animate attributeName="cx" values="240;160;240" dur="1.8s" repeatCount="indefinite" />',
        '  </circle>',
        '  <text x="200" y="93" font-family="monospace" font-size="7.5" fill="#94a3b8" text-anchor="middle">FRAMED PACKETS</text>',
        '</svg>'
      ].join('');
    });
  }

  // --- 7. Acoustic TDoA Triangulation (Module 3) ---
  function initAcousticTdoaVisuals() {
    var els = document.querySelectorAll('.acoustic-tdoa-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(168,85,247,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#a855f7" font-weight="700">3-MIC EQUILATERAL TDoA ACOUSTIC LOCALIZATION</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">RP2040 PIO • 16-BIT 48kHz</text>',
        '  <!-- Mic Array Triangle -->',
        '  <polygon points="200,45 130,135 270,135" fill="none" stroke="rgba(168,85,247,0.4)" stroke-width="1.5" stroke-dasharray="4 4" />',
        '  <!-- Mic 1 (Top) -->',
        '  <circle cx="200" cy="45" r="6" fill="#a855f7" />',
        '  <text x="200" y="38" font-family="monospace" font-size="7.5" fill="#ffffff" text-anchor="middle">MIC 1 (0°)</text>',
        '  <!-- Mic 2 (Bottom-Left) -->',
        '  <circle cx="130" cy="135" r="6" fill="#00f0ff" />',
        '  <text x="120" y="148" font-family="monospace" font-size="7.5" fill="#ffffff" text-anchor="end">MIC 2 (120°)</text>',
        '  <!-- Mic 3 (Bottom-Right) -->',
        '  <circle cx="270" cy="135" r="6" fill="#10b981" />',
        '  <text x="280" y="148" font-family="monospace" font-size="7.5" fill="#ffffff">MIC 3 (240°)</text>',
        '  <!-- Wavefront Rings -->',
        '  <circle cx="200" cy="45" r="22" fill="none" stroke="rgba(168,85,247,0.4)" stroke-width="1"><animate attributeName="r" values="6;50" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="2s" repeatCount="indefinite"/></circle>',
        '  <circle cx="130" cy="135" r="22" fill="none" stroke="rgba(0,240,255,0.4)" stroke-width="1"><animate attributeName="r" values="6;50" dur="2s" begin="0.3s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="2s" begin="0.3s" repeatCount="indefinite"/></circle>',
        '  <circle cx="270" cy="135" r="22" fill="none" stroke="rgba(16,185,129,0.4)" stroke-width="1"><animate attributeName="r" values="6;50" dur="2s" begin="0.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="2s" begin="0.6s" repeatCount="indefinite"/></circle>',
        '  <!-- Azimuth Ray -->',
        '  <line x1="200" y1="105" x2="290" y2="70" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 3" />',
        '  <text x="300" y="72" font-family="monospace" font-size="8" fill="#f59e0b" font-weight="700">AZIMUTH: θ = 48.6°</text>',
        '</svg>'
      ].join('');
    });
  }

  // --- 8. FMCW Range-Doppler Radar (Module 5 & Project 3) ---
  function initRadarFmcwVisuals() {
    var els = document.querySelectorAll('.radar-fmcw-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(16,185,129,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#10b981" font-weight="700">24GHz FMCW MILLIMETER-WAVE RADAR MICRO-DOPPLER</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">LD2410 • BREATHING VAD</text>',
        '  <!-- Radar PPI Sweep Sector -->',
        '  <path d="M120 140 A100 100 0 0 1 20 60 L120 140 Z" fill="rgba(16,185,129,0.06)" stroke="rgba(16,185,129,0.3)" stroke-width="1" />',
        '  <circle cx="120" cy="140" r="40" fill="none" stroke="rgba(16,185,129,0.2)" />',
        '  <circle cx="120" cy="140" r="75" fill="none" stroke="rgba(16,185,129,0.2)" />',
        '  <!-- Rotating Radar Beam -->',
        '  <line x1="120" y1="140" x2="60" y2="70" stroke="#10b981" stroke-width="2">',
        '    <animateTransform attributeName="transform" type="rotate" from="0 120 140" to="90 120 140" dur="3s" repeatCount="indefinite" />',
        '  </line>',
        '  <!-- Target Blip -->',
        '  <circle cx="85" cy="100" r="4" fill="#00f0ff"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.5s" repeatCount="indefinite"/></circle>',
        '  <text x="95" y="100" font-family="monospace" font-size="7.5" fill="#00f0ff">TARGET: 1.4m // 0.28Hz</text>',
        '  <!-- Respiration Phase Wave -->',
        '  <g transform="translate(190, 48)">',
        '    <rect x="0" y="0" width="185" height="92" rx="4" fill="#050a16" stroke="rgba(255,255,255,0.08)" />',
        '    <text x="10" y="16" font-family="monospace" font-size="7.5" fill="#94a3b8">CHEST WALL DISPLACEMENT (mm)</text>',
        '    <path d="M10 50 Q 30 20, 55 50 T 100 50 T 145 50 T 180 50" fill="none" stroke="#10b981" stroke-width="1.8">',
        '      <animate attributeName="stroke-dasharray" values="100, 20; 20, 100; 100, 20" dur="4s" repeatCount="indefinite" />',
        '    </path>',
        '    <text x="10" y="80" font-family="monospace" font-size="7" fill="#10b981">● SOLID STATE RELAY: ARMED</text>',
        '  </g>',
        '</svg>'
      ].join('');
    });
  }

  // --- 9. Lockless SPSC Ring Buffer (Module 2 / Bio) ---
  function initIpcRingbufferVisuals() {
    var els = document.querySelectorAll('.ipc-ringbuffer-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(0,240,255,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#00f0ff" font-weight="700">LOCKLESS SPSC RING BUFFER // alignas(64)</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">std::memory_order_acquire / release</text>',
        '  <circle cx="200" cy="95" r="50" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="16" />',
        '  <circle cx="200" cy="95" r="50" fill="none" stroke="#00f0ff" stroke-width="16" stroke-dasharray="140 314" stroke-linecap="round">',
        '    <animateTransform attributeName="transform" type="rotate" from="0 200 95" to="360 200 95" dur="4s" repeatCount="indefinite" />',
        '  </circle>',
        '  <circle cx="200" cy="45" r="4" fill="#10b981" />',
        '  <text x="200" y="38" font-family="monospace" font-size="7.5" fill="#10b981" text-anchor="middle">HEAD (CONSUMER)</text>',
        '  <circle cx="200" cy="145" r="4" fill="#a855f7" />',
        '  <text x="200" y="160" font-family="monospace" font-size="7.5" fill="#a855f7" text-anchor="middle">TAIL (PRODUCER)</text>',
        '  <text x="200" y="93" font-family="monospace" font-size="8.5" fill="#ffffff" font-weight="700" text-anchor="middle">64-BYTE CACHE</text>',
        '  <text x="200" y="105" font-family="monospace" font-size="7.5" fill="#00f0ff" text-anchor="middle">ZERO-COPY DMA</text>',
        '  <text x="25" y="95" font-family="monospace" font-size="7.5" fill="#94a3b8">DEPTH: 4096 FRAMES</text>',
        '  <text x="375" y="95" font-family="monospace" font-size="7.5" fill="#10b981" text-anchor="end">CONTENTION: 0.00%</text>',
        '</svg>'
      ].join('');
    });
  }

  // --- 10. Motor Stiction Kick Pulse (Module 5) ---
  function initMotorStictionVisuals() {
    var els = document.querySelectorAll('.motor-stiction-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(245,158,11,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#f59e0b" font-weight="700">RP2040 PWM STICTION KICK PULSE (+45% 220ms)</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">OVERCOMING ROLLER COULOMB FRICTION</text>',
        '  <line x1="35" y1="130" x2="365" y2="130" stroke="rgba(255,255,255,0.15)" />',
        '  <line x1="35" y1="45" x2="35" y2="130" stroke="rgba(255,255,255,0.15)" />',
        '  <path d="M 35 130 L 70 130 L 70 55 L 150 55 L 150 95 L 365 95" fill="none" stroke="#f59e0b" stroke-width="2.2" />',
        '  <path d="M 70 130 L 70 55 L 150 55 L 150 130 Z" fill="rgba(245,158,11,0.15)" />',
        '  <text x="110" y="75" font-family="monospace" font-size="8" fill="#f59e0b" font-weight="700" text-anchor="middle">+45% KICK</text>',
        '  <text x="110" y="88" font-family="monospace" font-size="7" fill="#cbd5e1" text-anchor="middle">220ms DURATION</text>',
        '  <text x="250" y="90" font-family="monospace" font-size="7.5" fill="#10b981">STEADY CRUISE PWM (18%)</text>',
        '  <line x1="70" y1="135" x2="150" y2="135" stroke="#f59e0b" stroke-width="1" stroke-dasharray="2 2" />',
        '  <text x="110" y="148" font-family="monospace" font-size="7.5" fill="#94a3b8" text-anchor="middle">BREAKAWAY COULOMB THRESHOLD</text>',
        '</svg>'
      ].join('');
    });
  }

  // --- 11. Opus 16kHz DSP Frame Engine (Module 7) ---
  function initDspOpusVisuals() {
    var els = document.querySelectorAll('.dsp-opus-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(192,132,252,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#c084fc" font-weight="700">OPUS 16kHz 960-SAMPLE DSP FRAME ENGINE</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">60ms WEBSOCKET STREAMING</text>',
        '  <g transform="translate(25, 48)">',
        '    <rect x="0" y="0" width="105" height="42" rx="4" fill="#0b1329" stroke="rgba(0,240,255,0.4)" stroke-width="1" />',
        '    <text x="52" y="16" font-family="monospace" font-size="7.5" fill="#00f0ff" text-anchor="middle">16kHz 16-BIT PCM</text>',
        '    <text x="52" y="32" font-family="monospace" font-size="7" fill="#94a3b8" text-anchor="middle">960 Samples / Frame</text>',
        '  </g>',
        '  <line x1="135" y1="69" x2="165" y2="69" stroke="#c084fc" stroke-width="1.8" />',
        '  <g transform="translate(170, 48)">',
        '    <rect x="0" y="0" width="105" height="42" rx="4" fill="#0b1329" stroke="rgba(192,132,252,0.4)" stroke-width="1" />',
        '    <text x="52" y="16" font-family="monospace" font-size="7.5" fill="#c084fc" text-anchor="middle">MDCT FILTERBANK</text>',
        '    <text x="52" y="32" font-family="monospace" font-size="7" fill="#94a3b8" text-anchor="middle">21 Psychoacoustic Bark</text>',
        '  </g>',
        '  <line x1="280" y1="69" x2="310" y2="69" stroke="#10b981" stroke-width="1.8" />',
        '  <g transform="translate(315, 48)">',
        '    <rect x="0" y="0" width="60" height="42" rx="4" fill="#0b1329" stroke="rgba(16,185,129,0.5)" stroke-width="1" />',
        '    <text x="30" y="16" font-family="monospace" font-size="7.5" fill="#10b981" text-anchor="middle">OPUS</text>',
        '    <text x="30" y="32" font-family="monospace" font-size="7" fill="#94a3b8" text-anchor="middle">80 Bytes</text>',
        '  </g>',
        '  <g transform="translate(25, 102)">',
        '    <rect x="0" y="0" width="350" height="42" rx="4" fill="#050a16" stroke="rgba(255,255,255,0.06)" />',
        '    <rect x="15" y="12" width="6" height="22" rx="1" fill="#00f0ff"><animate attributeName="height" values="8;24;14;26;8" dur="1.2s" repeatCount="indefinite" /></rect>',
        '    <rect x="30" y="8" width="6" height="26" rx="1" fill="#00f0ff"><animate attributeName="height" values="16;28;12;24;16" dur="0.9s" repeatCount="indefinite" /></rect>',
        '    <rect x="45" y="14" width="6" height="20" rx="1" fill="#7000ff"><animate attributeName="height" values="22;10;26;12;22" dur="1.1s" repeatCount="indefinite" /></rect>',
        '    <rect x="60" y="6" width="6" height="28" rx="1" fill="#7000ff"><animate attributeName="height" values="12;28;16;24;12" dur="0.8s" repeatCount="indefinite" /></rect>',
        '    <rect x="75" y="10" width="6" height="24" rx="1" fill="#c084fc"><animate attributeName="height" values="24;12;26;8;24" dur="1.3s" repeatCount="indefinite" /></rect>',
        '    <rect x="90" y="16" width="6" height="18" rx="1" fill="#c084fc"><animate attributeName="height" values="10;22;8;26;10" dur="1.0s" repeatCount="indefinite" /></rect>',
        '    <rect x="105" y="12" width="6" height="22" rx="1" fill="#10b981"><animate attributeName="height" values="18;10;24;12;18" dur="0.95s" repeatCount="indefinite" /></rect>',
        '    <text x="135" y="26" font-family="monospace" font-size="8" fill="#10b981">60ms CHUNK LATENCY • WEBSOCKET STREAMING ACTIVE</text>',
        '  </g>',
        '</svg>'
      ].join('');
    });
  }

  // --- 12. Morphological AI & Umwelt Pipeline (Module 9 / Bio - Ref 2 Hexagonal) ---
  function initMorphologicalAiVisuals() {
    var els = document.querySelectorAll('.morphological-ai-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(16,185,129,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#10b981" font-weight="700">CO-EVOLUTIONARY MORPHOLOGICAL UMWELT PIPELINE</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">IIT 4.0 INTEGRATED AGENCY</text>',
        '  <polygon points="50,60 75,45 100,60 100,90 75,105 50,90" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5" />',
        '  <text x="75" y="74" font-family="monospace" font-size="8" fill="#10b981" font-weight="700" text-anchor="middle">01</text>',
        '  <text x="75" y="85" font-family="monospace" font-size="6.5" fill="#cbd5e1" text-anchor="middle">SENSE</text>',
        '  <line x1="100" y1="75" x2="140" y2="75" stroke="#10b981" stroke-width="1.8" stroke-dasharray="3 3">',
        '    <animate attributeName="stroke-dashoffset" values="6;0" dur="0.8s" repeatCount="indefinite" />',
        '  </line>',
        '  <polygon points="140,60 165,45 190,60 190,90 165,105 140,90" fill="rgba(0,240,255,0.12)" stroke="#00f0ff" stroke-width="1.5" />',
        '  <text x="165" y="74" font-family="monospace" font-size="8" fill="#00f0ff" font-weight="700" text-anchor="middle">02</text>',
        '  <text x="165" y="85" font-family="monospace" font-size="6.5" fill="#cbd5e1" text-anchor="middle">REFLEX</text>',
        '  <line x1="190" y1="75" x2="230" y2="75" stroke="#00f0ff" stroke-width="1.8" stroke-dasharray="3 3">',
        '    <animate attributeName="stroke-dashoffset" values="6;0" dur="0.8s" repeatCount="indefinite" />',
        '  </line>',
        '  <polygon points="230,60 255,45 280,60 280,90 255,105 230,90" fill="rgba(168,85,247,0.12)" stroke="#a855f7" stroke-width="1.5" />',
        '  <text x="255" y="74" font-family="monospace" font-size="8" fill="#a855f7" font-weight="700" text-anchor="middle">03</text>',
        '  <text x="255" y="85" font-family="monospace" font-size="6.5" fill="#cbd5e1" text-anchor="middle">EMBODY</text>',
        '  <line x1="280" y1="75" x2="320" y2="75" stroke="#a855f7" stroke-width="1.8" stroke-dasharray="3 3">',
        '    <animate attributeName="stroke-dashoffset" values="6;0" dur="0.8s" repeatCount="indefinite" />',
        '  </line>',
        '  <polygon points="320,60 345,45 370,60 370,90 345,105 320,90" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5" />',
        '  <text x="345" y="74" font-family="monospace" font-size="8" fill="#f59e0b" font-weight="700" text-anchor="middle">04</text>',
        '  <text x="345" y="85" font-family="monospace" font-size="6.5" fill="#cbd5e1" text-anchor="middle">AGENCY</text>',
        '  <g transform="translate(25, 125)">',
        '    <rect x="0" y="0" width="350" height="24" rx="4" fill="#050a16" stroke="rgba(255,255,255,0.06)" />',
        '    <text x="175" y="16" font-family="monospace" font-size="7.5" fill="#10b981" font-weight="600" text-anchor="middle">MORPHOLOGICAL FEEDFORWARD LOOP // 150M-YEAR OPTIMIZED</text>',
        '  </g>',
        '</svg>'
      ].join('');
    });
  }

  // --- 13. Autonomic Telemetry Mesh (Module 10 / Bio - Ref 1 Radial Graph) ---
  function initTelemetryMeshVisuals() {
    var els = document.querySelectorAll('.telemetry-mesh-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(56,189,248,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#38bdf8" font-weight="700">AUTONOMIC HARDWARE TELEMETRY // 4-TIER STAR-MESH</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">UDP HEARTBEAT &lt; 0.2ms</text>',
        '  <circle cx="200" cy="95" r="22" fill="#0c1830" stroke="#38bdf8" stroke-width="2" />',
        '  <text x="200" y="94" font-family="monospace" font-size="7.5" fill="#38bdf8" font-weight="700" text-anchor="middle">UBUNTU</text>',
        '  <text x="200" y="104" font-family="monospace" font-size="6.5" fill="#94a3b8" text-anchor="middle">HOST</text>',
        '  <circle cx="70" cy="95" r="15" fill="#050a16" stroke="#10b981" stroke-width="1.5" />',
        '  <text x="70" y="98" font-family="monospace" font-size="7" fill="#10b981" text-anchor="middle">RP2040</text>',
        '  <circle cx="330" cy="95" r="15" fill="#050a16" stroke="#00f0ff" stroke-width="1.5" />',
        '  <text x="330" y="98" font-family="monospace" font-size="7" fill="#00f0ff" text-anchor="middle">ESP32</text>',
        '  <circle cx="200" cy="46" r="12" fill="#050a16" stroke="#f59e0b" stroke-width="1.5" />',
        '  <text x="200" y="49" font-family="monospace" font-size="6" fill="#f59e0b" text-anchor="middle">RADAR</text>',
        '  <circle cx="200" cy="144" r="12" fill="#050a16" stroke="#a855f7" stroke-width="1.5" />',
        '  <text x="200" y="147" font-family="monospace" font-size="6" fill="#a855f7" text-anchor="middle">KIOSK</text>',
        '  <line x1="85" y1="95" x2="178" y2="95" stroke="#10b981" stroke-width="1.5" stroke-dasharray="4 4" />',
        '  <line x1="222" y1="95" x2="315" y2="95" stroke="#00f0ff" stroke-width="1.5" stroke-dasharray="4 4" />',
        '  <line x1="200" y1="58" x2="200" y2="73" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3 3" />',
        '  <line x1="200" y1="117" x2="200" y2="132" stroke="#a855f7" stroke-width="1.5" stroke-dasharray="3 3" />',
        '  <circle cx="130" cy="95" r="3" fill="#10b981"><animate attributeName="cx" values="85;178;85" dur="1.5s" repeatCount="indefinite" /></circle>',
        '  <circle cx="270" cy="95" r="3" fill="#00f0ff"><animate attributeName="cx" values="315;222;315" dur="1.5s" repeatCount="indefinite" /></circle>',
        '</svg>'
      ].join('');
    });
  }

  // --- 14. Quantum Atomic Orbital Model (Bio Curiosity 1) ---
  function initQuantumOrbitalVisuals() {
    var els = document.querySelectorAll('.quantum-orbital-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(0,240,255,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#00f0ff" font-weight="700">QUANTUM ATOMIC LATTICE // COHERENCE &amp; ENERGY STATES</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">DEUTSCH-HARARI BRIDGE</text>',
        '  <g transform="translate(200, 95)">',
        '    <circle cx="0" cy="0" r="10" fill="#00f0ff" opacity="0.3" />',
        '    <circle cx="0" cy="0" r="6" fill="#00f0ff" />',
        '    <circle cx="0" cy="0" r="3" fill="#ffffff" />',
        '    <ellipse cx="0" cy="0" rx="75" ry="24" fill="none" stroke="rgba(0,240,255,0.35)" stroke-width="1.2" />',
        '    <ellipse cx="0" cy="0" rx="75" ry="24" fill="none" stroke="rgba(168,85,247,0.35)" stroke-width="1.2" transform="rotate(60)" />',
        '    <ellipse cx="0" cy="0" rx="75" ry="24" fill="none" stroke="rgba(16,185,129,0.35)" stroke-width="1.2" transform="rotate(120)" />',
        '    <circle cx="65" cy="0" r="3.5" fill="#00f0ff"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="3s" repeatCount="indefinite" /></circle>',
        '    <circle cx="0" cy="65" r="3.5" fill="#a855f7"><animateTransform attributeName="transform" type="rotate" from="60" to="420" dur="4s" repeatCount="indefinite" /></circle>',
        '    <circle cx="-55" cy="0" r="3.5" fill="#10b981"><animateTransform attributeName="transform" type="rotate" from="120" to="480" dur="3.5s" repeatCount="indefinite" /></circle>',
        '  </g>',
        '  <text x="25" y="80" font-family="monospace" font-size="7.5" fill="#00f0ff">BANDGAP: 1.12 eV</text>',
        '  <text x="25" y="98" font-family="monospace" font-size="7.5" fill="#a855f7">COHERENCE: 99.98%</text>',
        '  <text x="25" y="116" font-family="monospace" font-size="7.5" fill="#10b981">FERMI LEVEL: 0.56 eV</text>',
        '  <text x="375" y="98" font-family="monospace" font-size="7.5" fill="#cbd5e1" text-anchor="end">WAVE-PARTICLE PROBABILITY</text>',
        '  <text x="375" y="116" font-family="monospace" font-size="7.5" fill="#00f0ff" text-anchor="end">ψ(x,t) = Ae^(i(kx - ωt))</text>',
        '</svg>'
      ].join('');
    });
  }

  // --- 15. Biomimetic DNA Helix & Silicon Logic (Bio Curiosity 2) ---
  function initBiomimeticHelixVisuals() {
    var els = document.querySelectorAll('.biomimetic-helix-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(168,85,247,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#a855f7" font-weight="700">BIOMIMETIC CODE // 150M-YEAR EVOLUTIONARY HARDWARE</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">NUCLEOTIDE TO SILICON GATE</text>',
        '  <g transform="translate(25, 48)">',
        '    <rect x="0" y="0" width="350" height="65" rx="4" fill="#050a16" stroke="rgba(255,255,255,0.06)" />',
        '    <path d="M15 32 Q 55 5, 95 32 T 175 32 T 255 32 T 335 32" fill="none" stroke="#00f0ff" stroke-width="2" />',
        '    <path d="M15 32 Q 55 59, 95 32 T 175 32 T 255 32 T 335 32" fill="none" stroke="#a855f7" stroke-width="2" />',
        '    <line x1="55" y1="18" x2="55" y2="46" stroke="#10b981" stroke-width="1.8" />',
        '    <line x1="95" y1="32" x2="95" y2="32" stroke="#ffffff" stroke-width="3" />',
        '    <line x1="135" y1="46" x2="135" y2="18" stroke="#f59e0b" stroke-width="1.8" />',
        '    <line x1="175" y1="32" x2="175" y2="32" stroke="#ffffff" stroke-width="3" />',
        '    <line x1="215" y1="18" x2="215" y2="46" stroke="#10b981" stroke-width="1.8" />',
        '    <line x1="255" y1="32" x2="255" y2="32" stroke="#ffffff" stroke-width="3" />',
        '    <line x1="295" y1="46" x2="295" y2="18" stroke="#f59e0b" stroke-width="1.8" />',
        '    <text x="55" y="14" font-family="monospace" font-size="6.5" fill="#10b981" text-anchor="middle">A-T</text>',
        '    <text x="135" y="60" font-family="monospace" font-size="6.5" fill="#f59e0b" text-anchor="middle">G-C</text>',
        '    <text x="215" y="14" font-family="monospace" font-size="6.5" fill="#10b981" text-anchor="middle">A-T</text>',
        '    <text x="295" y="60" font-family="monospace" font-size="6.5" fill="#f59e0b" text-anchor="middle">G-C</text>',
        '  </g>',
        '  <text x="25" y="135" font-family="monospace" font-size="7.5" fill="#00f0ff">BIOLOGICAL CODE: 4 BASES (A, C, T, G)</text>',
        '  <text x="25" y="148" font-family="monospace" font-size="7.5" fill="#10b981">ENERGY EFFICIENCY: 10^18 OPS / JOULE</text>',
        '  <text x="375" y="135" font-family="monospace" font-size="7.5" fill="#a855f7" text-anchor="end">EMBODIED SILICON: 2 STATES (0, 1)</text>',
        '  <text x="375" y="148" font-family="monospace" font-size="7.5" fill="#cbd5e1" text-anchor="end">GENOMIC ALGORITHM OPTIMIZED</text>',
        '</svg>'
      ].join('');
    });
  }

  // --- 16. Xiaozhi Dual-Screen Controller (Bio Project 1) ---
  function initXiaozhiLiveVisuals() {
    var els = document.querySelectorAll('.xiaozhi-live-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(0,240,255,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#00f0ff" font-weight="700">XIAOZHI DUAL-SCREEN WORKBENCH CONTROLLER</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">FREERTOS • LVGL 9 • OPUS SPEECH DSP</text>',
        '  <g transform="translate(60, 92)">',
        '    <circle cx="0" cy="0" r="38" fill="#040814" stroke="#00f0ff" stroke-width="2" />',
        '    <circle cx="0" cy="0" r="32" fill="none" stroke="rgba(0,240,255,0.2)" stroke-dasharray="3 3" />',
        '    <path d="M-22 8 Q -10 -15, 0 8 T 22 8" fill="none" stroke="#10b981" stroke-width="1.8">',
        '      <animate attributeName="d" values="M-22 8 Q -10 -15, 0 8 T 22 8; M-22 0 Q -10 18, 0 0 T 22 0; M-22 8 Q -10 -15, 0 8 T 22 8" dur="1.2s" repeatCount="indefinite" />',
        '    </path>',
        '    <text x="0" y="24" font-family="monospace" font-size="6.5" fill="#00f0ff" text-anchor="middle">ST7701S RGB</text>',
        '  </g>',
        '  <line x1="108" y1="92" x2="168" y2="92" stroke="#00f0ff" stroke-width="2" />',
        '  <circle cx="138" cy="92" r="3" fill="#00f0ff"><animate attributeName="cx" values="110;166;110" dur="1.2s" repeatCount="indefinite" /></circle>',
        '  <g transform="translate(175, 48)">',
        '    <rect x="0" y="0" width="195" height="90" rx="4" fill="#050a16" stroke="rgba(0,240,255,0.3)" stroke-width="1" />',
        '    <text x="10" y="18" font-family="monospace" font-size="7.5" fill="#00f0ff" font-weight="700">GROQ LPU REFLEX TERMINAL</text>',
        '    <text x="10" y="34" font-family="monospace" font-size="7" fill="#10b981">&gt; TTS LATENCY: 380ms</text>',
        '    <text x="10" y="48" font-family="monospace" font-size="7" fill="#94a3b8">&gt; MODEL: LLAMA-3.3-70B</text>',
        '    <text x="10" y="62" font-family="monospace" font-size="7" fill="#c084fc">&gt; MCP TOOLS: 14 NODES ACTIVE</text>',
        '    <text x="10" y="78" font-family="monospace" font-size="7" fill="#10b981">● SPEECH STREAM: NOMINAL</text>',
        '  </g>',
        '</svg>'
      ].join('');
    });
  }

  // --- 17. Circuit Builder Schematic Netlist (Bio Project 2) ---
  function initCircuitBuilderVisuals() {
    var els = document.querySelectorAll('.circuit-builder-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(56,189,248,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#38bdf8" font-weight="700">AUTONOMOUS SVG SCHEMATIC &amp; NETLIST ENGINE</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">AI HEURISTIC VERIFICATION</text>',
        '  <path d="M 40 70 L 120 70 L 120 95 L 210 95 L 210 65 L 310 65 L 310 110 L 360 110" fill="none" stroke="rgba(56,189,248,0.35)" stroke-width="2" />',
        '  <path d="M 40 70 L 120 70 L 120 95 L 210 95 L 210 65 L 310 65 L 310 110 L 360 110" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="10 20">',
        '    <animate attributeName="stroke-dashoffset" values="30;0" dur="1s" repeatCount="indefinite" />',
        '  </path>',
        '  <rect x="120" y="55" width="75" height="55" rx="4" fill="#0b162c" stroke="#38bdf8" stroke-width="1.4" />',
        '  <text x="157" y="78" font-family="monospace" font-size="7.5" fill="#38bdf8" font-weight="700" text-anchor="middle">ESP32-S3</text>',
        '  <text x="157" y="94" font-family="monospace" font-size="6.5" fill="#94a3b8" text-anchor="middle">PINOUT GUARD</text>',
        '  <rect x="235" y="58" width="28" height="14" fill="#060e1e" stroke="#10b981" stroke-width="1.2" />',
        '  <text x="249" y="68" font-family="monospace" font-size="6" fill="#10b981" text-anchor="middle">10kΩ</text>',
        '  <text x="40" y="60" font-family="monospace" font-size="7.5" fill="#f59e0b">VCC: 3.30V</text>',
        '  <text x="360" y="100" font-family="monospace" font-size="7.5" fill="#10b981" text-anchor="end">GND: 0.00V</text>',
        '  <g transform="translate(25, 125)">',
        '    <rect x="0" y="0" width="350" height="24" rx="4" fill="#050a16" stroke="rgba(255,255,255,0.06)" />',
        '    <text x="12" y="16" font-family="monospace" font-size="7" fill="#10b981">✓ NO SHORT CIRCUITS</text>',
        '    <text x="140" y="16" font-family="monospace" font-size="7" fill="#00f0ff">✓ VOLTAGE LEVELS VERIFIED</text>',
        '    <text x="280" y="16" font-family="monospace" font-size="7" fill="#38bdf8">✓ PIN CONFLICTS: 0</text>',
        '  </g>',
        '</svg>'
      ].join('');
    });
  }

  // --- 18. Hardware Push-To-Talk Dictation (Bio Project 3) ---
  function initPttAudioVisuals() {
    var els = document.querySelectorAll('.ptt-audio-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(192,132,252,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#c084fc" font-weight="700">HARDWARE PUSH-TO-TALK DESKTOP DICTATION</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">EVIOCGRAB • ZERO-LATENCY OS HOOK</text>',
        '  <g transform="translate(45, 52)">',
        '    <circle cx="30" cy="35" r="28" fill="#1a0b2e" stroke="#c084fc" stroke-width="2" />',
        '    <circle cx="30" cy="35" r="20" fill="rgba(192,132,252,0.2)" />',
        '    <path d="M26 25 L34 25 M30 25 L30 42 M24 37 L36 37" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />',
        '    <text x="30" y="74" font-family="monospace" font-size="7" fill="#c084fc" text-anchor="middle">PTT SWITCH</text>',
        '  </g>',
        '  <g transform="translate(130, 52)">',
        '    <rect x="0" y="0" width="240" height="85" rx="4" fill="#050a16" stroke="rgba(192,132,252,0.25)" />',
        '    <rect x="15" y="30" width="8" height="45" rx="2" fill="#c084fc"><animate attributeName="height" values="20;50;35;55;20" dur="0.9s" repeatCount="indefinite" /></rect>',
        '    <rect x="28" y="22" width="8" height="53" rx="2" fill="#c084fc"><animate attributeName="height" values="35;60;25;50;35" dur="1.1s" repeatCount="indefinite" /></rect>',
        '    <rect x="41" y="15" width="8" height="60" rx="2" fill="#00f0ff"><animate attributeName="height" values="50;25;60;30;50" dur="0.8s" repeatCount="indefinite" /></rect>',
        '    <rect x="54" y="28" width="8" height="47" rx="2" fill="#00f0ff"><animate attributeName="height" values="25;55;30;60;25" dur="1.0s" repeatCount="indefinite" /></rect>',
        '    <rect x="67" y="35" width="8" height="40" rx="2" fill="#10b981"><animate attributeName="height" values="40;20;55;25;40" dur="1.2s" repeatCount="indefinite" /></rect>',
        '    <rect x="80" y="18" width="8" height="57" rx="2" fill="#10b981"><animate attributeName="height" values="30;58;22;50;30" dur="0.75s" repeatCount="indefinite" /></rect>',
        '    <rect x="93" y="25" width="8" height="50" rx="2" fill="#f59e0b"><animate attributeName="height" values="45;20;52;30;45" dur="1.15s" repeatCount="indefinite" /></rect>',
        '    <rect x="106" y="32" width="8" height="43" rx="2" fill="#f59e0b"><animate attributeName="height" values="22;48;28;54;22" dur="0.95s" repeatCount="indefinite" /></rect>',
        '    <text x="125" y="30" font-family="monospace" font-size="7.5" fill="#cbd5e1">16kHz 16-BIT AUDIO STREAM</text>',
        '    <text x="125" y="46" font-family="monospace" font-size="7" fill="#10b981">VAD ACTIVE // SNR &gt; 24dB</text>',
        '    <text x="125" y="62" font-family="monospace" font-size="7" fill="#00f0ff">OS INTERCEPT: &lt; 0.4ms</text>',
        '  </g>',
        '</svg>'
      ].join('');
    });
  }

  // --- 19. MaTouch 3.16 Cybernetic Display (Bio Project 5) ---
  function initMatouchCompanionVisuals() {
    var els = document.querySelectorAll('.matouch-companion-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(245,158,11,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#f59e0b" font-weight="700">MATOUCH 3.16 ESP32-S3 CYBERNETIC DISPLAY</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">ST7701S RGB • ROTARY ENCODER</text>',
        '  <g transform="translate(100, 95)">',
        '    <circle cx="0" cy="0" r="44" fill="#080e1e" stroke="#f59e0b" stroke-width="2" stroke-dasharray="2 3" />',
        '    <circle cx="0" cy="0" r="36" fill="#04060e" stroke="rgba(0,240,255,0.4)" stroke-width="1.5" />',
        '    <line x1="0" y1="0" x2="22" y2="-18" stroke="#00f0ff" stroke-width="2.2" stroke-linecap="round">',
        '      <animateTransform attributeName="transform" type="rotate" from="-60" to="180" dur="3s" repeatCount="indefinite" />',
        '    </line>',
        '    <circle cx="0" cy="0" r="4" fill="#f59e0b" />',
        '  </g>',
        '  <g transform="translate(170, 48)">',
        '    <rect x="0" y="0" width="200" height="88" rx="4" fill="#050a16" stroke="rgba(245,158,11,0.25)" />',
        '    <text x="12" y="20" font-family="monospace" font-size="7.5" fill="#f59e0b" font-weight="700">ROTARY ENCODER BUS</text>',
        '    <text x="12" y="36" font-family="monospace" font-size="7" fill="#00f0ff">&gt; QUADRATURE PULSES: 24/REV</text>',
        '    <text x="12" y="50" font-family="monospace" font-size="7" fill="#cbd5e1">&gt; RESOLUTION: 480x480 RGB565</text>',
        '    <text x="12" y="64" font-family="monospace" font-size="7" fill="#10b981">&gt; FRAME RATE: 60FPS DMA</text>',
        '    <text x="12" y="78" font-family="monospace" font-size="7" fill="#38bdf8">&gt; TOUCH CONTROLLER: CST816D</text>',
        '  </g>',
        '</svg>'
      ].join('');
    });
  }

  // --- 20. Soldering Thermal Watchdog & AC Relays (Bio Project 4) ---
  function initSolderingThermalVisuals() {
    var els = document.querySelectorAll('.soldering-thermal-visual');
    els.forEach(function (el) {
      el.innerHTML = [
        '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
        '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="rgba(239,68,68,0.3)" stroke-width="1.2" />',
        '  <text x="25" y="30" font-family="monospace" font-size="9" fill="#ef4444" font-weight="700">SOLDERING THERMAL WATCHDOG &amp; AC RELAYS</text>',
        '  <text x="375" y="30" font-family="monospace" font-size="8.5" fill="#94a3b8" text-anchor="end">FMCW RADAR HUMAN PRESENCE GATING</text>',
        '  <g transform="translate(25, 48)">',
        '    <rect x="0" y="0" width="180" height="90" rx="4" fill="#050a16" stroke="rgba(239,68,68,0.25)" />',
        '    <text x="10" y="16" font-family="monospace" font-size="7.5" fill="#ef4444">PID TEMPERATURE (°C)</text>',
        '    <path d="M 15 75 Q 40 75, 60 28 T 170 28" fill="none" stroke="#ef4444" stroke-width="2" />',
        '    <line x1="15" y1="28" x2="170" y2="28" stroke="rgba(255,255,255,0.2)" stroke-dasharray="2 2" />',
        '    <text x="165" y="24" font-family="monospace" font-size="7" fill="#10b981" text-anchor="end">SETPOINT: 320°C</text>',
        '    <text x="10" y="82" font-family="monospace" font-size="7" fill="#cbd5e1">CLOSED-LOOP PID STABLE</text>',
        '  </g>',
        '  <g transform="translate(215, 48)">',
        '    <rect x="0" y="0" width="160" height="90" rx="4" fill="#050a16" stroke="rgba(16,185,129,0.25)" />',
        '    <text x="10" y="18" font-family="monospace" font-size="7.5" fill="#10b981">SOLID STATE RELAYS</text>',
        '    <rect x="10" y="28" width="140" height="22" rx="3" fill="rgba(239,68,68,0.15)" stroke="#ef4444" stroke-width="1" />',
        '    <text x="18" y="42" font-family="monospace" font-size="7" fill="#ef4444">RELAY 1 (IRON): ACTIVE</text>',
        '    <rect x="10" y="56" width="140" height="22" rx="3" fill="rgba(16,185,129,0.15)" stroke="#10b981" stroke-width="1" />',
        '    <text x="18" y="70" font-family="monospace" font-size="7" fill="#10b981">RELAY 2 (AUX): STANDBY</text>',
        '  </g>',
        '</svg>'
      ].join('');
    });
  }

  function initAll() {
    initHarmonicWaveforms();
    initKeycaps();
    initNeuralBusPackets();
    initMecanumKinematicsDiagrams();
    initNeonSimdVisuals();
    initCyberdeckBusVisuals();
    initAcousticTdoaVisuals();
    initRadarFmcwVisuals();
    initIpcRingbufferVisuals();
    initMotorStictionVisuals();
    initDspOpusVisuals();
    initMorphologicalAiVisuals();
    initTelemetryMeshVisuals();
    initQuantumOrbitalVisuals();
    initBiomimeticHelixVisuals();
    initXiaozhiLiveVisuals();
    initCircuitBuilderVisuals();
    initPttAudioVisuals();
    initMatouchCompanionVisuals();
    initSolderingThermalVisuals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
