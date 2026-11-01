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

  // --- 9. Generic Visualizer Generator for Remaining Modules ---
  function initGenericCyberVisuals() {
    var configs = [
      { sel: '.ipc-ringbuffer-visual', title: 'LOCKLESS SPSC RING BUFFER (alignas(64))', sub: 'ZERO-COPY ATOMIC HEAD/TAIL', color: '#00f0ff' },
      { sel: '.motor-stiction-visual', title: 'RP2040 PWM STICTION KICK PULSE (+45% 220ms)', sub: 'OVERCOMING ROLLER COULOMB FRICTION', color: '#f59e0b' },
      { sel: '.dsp-opus-visual', title: 'OPUS 16kHz 960-SAMPLE DSP FRAME ENGINE', sub: '60ms REAL-TIME WEBSOCKET STREAMING', color: '#c084fc' },
      { sel: '.morphological-ai-visual', title: 'CO-EVOLUTIONARY MORPHOLOGICAL UMWELT', sub: 'BIOLOGICAL SENSING & EMBODIED ROBOTICS', color: '#10b981' },
      { sel: '.telemetry-mesh-visual', title: 'AUTONOMIC 4-TIER HARDWARE TELEMETRY', sub: 'UDP HEARTBEAT & HARDWARE WATCHDOG', color: '#38bdf8' },
      { sel: '.xiaozhi-live-visual', title: 'XIAOZHI DUAL-SCREEN WORKBENCH CONTROLLER', sub: 'FREERTOS • LVGL 9 • OPUS SPEECH DSP', color: '#00f0ff' },
      { sel: '.circuit-builder-visual', title: 'AUTONOMOUS SVG SCHEMATIC & NETLIST ENGINE', sub: 'AI HEURISTIC VERIFICATION • PINOUT GUARD', color: '#38bdf8' },
      { sel: '.ptt-audio-visual', title: 'HARDWARE PUSH-TO-TALK DESKTOP DICTATION', sub: 'EVIOCGRAB • ZERO-LATENCY OS HOOK', color: '#c084fc' },
      { sel: '.matouch-companion-visual', title: 'MATOUCH 3.16 ESP32-S3 CYBERNETIC DISPLAY', sub: 'ST7701S RGB • ROTARY ENCODER BUS', color: '#f59e0b' },
      { sel: '.soldering-thermal-visual', title: 'SOLDERING THERMAL WATCHDOG & AC RELAYS', sub: 'FMCW HUMAN PRESENCE GATING', color: '#ef4444' },
      { sel: '.quantum-orbital-visual', title: 'QUANTUM ATOMIC LATTICE & COHERENCE MODEL', sub: 'DEUTSCH-HARARI EPISTEMOLOGICAL BRIDGE', color: '#00f0ff' },
      { sel: '.biomimetic-helix-visual', title: 'BIOMIMETIC CODE & EVOLUTIONARY DYNAMICS', sub: 'MOLECULAR CO-EVOLUTIONARY SCRIPTS', color: '#a855f7' }
    ];

    configs.forEach(function (cfg) {
      var els = document.querySelectorAll(cfg.sel);
      els.forEach(function (el) {
        el.innerHTML = [
          '<svg viewBox="0 0 400 170" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">',
          '  <rect x="10" y="10" width="380" height="150" rx="8" fill="rgba(8,14,28,0.7)" stroke="' + cfg.color + '" stroke-opacity="0.3" stroke-width="1.2" />',
          '  <text x="25" y="30" font-family="monospace" font-size="8.5" fill="' + cfg.color + '" font-weight="700">' + cfg.title + '</text>',
          '  <text x="375" y="30" font-family="monospace" font-size="8" fill="#94a3b8" text-anchor="end">' + cfg.sub + '</text>',
          '  <!-- Ambient Cyber Grid -->',
          '  <line x1="25" y1="42" x2="375" y2="42" stroke="rgba(255,255,255,0.06)" />',
          '  <g transform="translate(25, 52)">',
          '    <rect x="0" y="0" width="350" height="95" rx="6" fill="#050a16" stroke="rgba(255,255,255,0.06)" />',
          '    <!-- Animated telemetry traces -->',
          '    <path d="M10 48 Q 50 10, 90 48 T 170 48 T 250 48 T 330 48" fill="none" stroke="' + cfg.color + '" stroke-width="1.8" stroke-dasharray="8 4">',
          '      <animate attributeName="stroke-dashoffset" values="0;48" dur="2s" repeatCount="indefinite" />',
          '    </path>',
          '    <circle cx="90" cy="48" r="3.5" fill="' + cfg.color + '" />',
          '    <circle cx="170" cy="48" r="3.5" fill="' + cfg.color + '" />',
          '    <circle cx="250" cy="30" r="3.5" fill="#ffffff" />',
          '    <!-- Monospace status pills -->',
          '    <rect x="15" y="70" width="80" height="18" rx="3" fill="rgba(255,255,255,0.04)" stroke="' + cfg.color + '" stroke-opacity="0.4" />',
          '    <text x="55" y="82" font-family="monospace" font-size="7" fill="' + cfg.color + '" text-anchor="middle">STATUS: NOMINAL</text>',
          '    <rect x="105" y="70" width="90" height="18" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />',
          '    <text x="150" y="82" font-family="monospace" font-size="7" fill="#94a3b8" text-anchor="middle">JITTER &lt; 0.05ms</text>',
          '    <rect x="205" y="70" width="130" height="18" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />',
          '    <text x="270" y="82" font-family="monospace" font-size="7" fill="#10b981" text-anchor="middle">HARDWARE WATCHDOG ARMED</text>',
          '  </g>',
          '</svg>'
        ].join('');
      });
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
    initGenericCyberVisuals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
