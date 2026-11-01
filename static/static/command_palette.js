// command_palette.js - Sci-Fi HUD Command Palette (Ctrl+K / Cmd+K)
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('hud-command-palette-root')) return;

    var style = document.createElement('style');
    style.innerHTML = `
      #hud-cmd-modal {
        display: none;
        position: fixed;
        inset: 0;
        background: rgba(5, 8, 15, 0.85);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        z-index: 999999;
        align-items: flex-start;
        justify-content: center;
        padding-top: 12vh;
      }
      #hud-cmd-modal.active { display: flex; }
      #hud-cmd-box {
        width: 90%;
        max-width: 600px;
        background: #0d121d;
        border: 1px solid rgba(0, 240, 255, 0.4);
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0, 240, 255, 0.15), 0 0 1px 1px rgba(0, 240, 255, 0.2);
        overflow: hidden;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace;
      }
      #hud-cmd-input {
        width: 100%;
        padding: 16px 20px;
        background: transparent;
        border: none;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        color: #00f0ff;
        font-size: 16px;
        outline: none;
        box-sizing: border-box;
      }
      #hud-cmd-results {
        max-height: 380px;
        overflow-y: auto;
        padding: 8px 0;
      }
      .hud-cmd-item {
        padding: 12px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #e2e8f0;
        cursor: pointer;
        transition: all 0.15s ease;
        text-decoration: none;
      }
      .hud-cmd-item:hover, .hud-cmd-item.selected {
        background: rgba(0, 240, 255, 0.12);
        color: #00f0ff;
        padding-left: 24px;
      }
      .hud-cmd-badge {
        font-size: 11px;
        text-transform: uppercase;
        padding: 2px 8px;
        border-radius: 4px;
        background: rgba(255, 255, 255, 0.08);
        color: #94a3b8;
      }
    `;
    document.head.appendChild(style);

    var modal = document.createElement('div');
    modal.id = 'hud-cmd-modal';
    modal.innerHTML = `
      <div id="hud-cmd-box">
        <input id="hud-cmd-input" type="text" placeholder="Type a command or jump to chapter... (ESC to close)" autocomplete="off">
        <div id="hud-cmd-results">
          <a href="/megaseries/" class="hud-cmd-item">
            <span>★ Physical AI Megaseries & Rover Course (10 Chapters)</span>
            <span class="hud-cmd-badge">Course</span>
          </a>
          <a href="/bio.html" class="hud-cmd-item">
            <span>⚡ Ayush Dubey — Research Engineer Bio & Portfolio</span>
            <span class="hud-cmd-badge">Bio</span>
          </a>
          <a href="/" class="hud-cmd-item">
            <span>🖥️ Smart Electronics Workbench Hub</span>
            <span class="hud-cmd-badge">Studio</span>
          </a>
          <a href="/megaseries/#chapter-1" class="hud-cmd-item">
            <span>Module 1: Cyberdeck Form-Factor Architecture</span>
            <span class="hud-cmd-badge">Lab 1.1 - 1.5</span>
          </a>
          <a href="/megaseries/#chapter-4" class="hud-cmd-item">
            <span>Module 4: Mecanum Kinematics & 3-Mic DSP Array</span>
            <span class="hud-cmd-badge">Lab 4.1 - 4.5</span>
          </a>
          <a href="/megaseries/#chapter-7" class="hud-cmd-item">
            <span>Module 7: ROS2 Navigation & Front/Rear ToF Fusion</span>
            <span class="hud-cmd-badge">Lab 7.1 - 7.5</span>
          </a>
          <a href="/megaseries/#chapter-10" class="hud-cmd-item">
            <span>Module 10: Capstone Autonomous Physical AI Rover</span>
            <span class="hud-cmd-badge">Lab 10.1 - 10.5</span>
          </a>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    var input = document.getElementById('hud-cmd-input');
    function toggle(open) {
      if (open === undefined) open = !modal.classList.contains('active');
      if (open) {
        modal.classList.add('active');
        input.value = '';
        input.focus();
      } else {
        modal.classList.remove('active');
      }
    }

    window.toggleCommandPalette = toggle;

    window.addEventListener('keydown', function(e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        toggle();
      } else if (e.key === 'Escape' && modal.classList.contains('active')) {
        toggle(false);
      }
    });

    modal.addEventListener('click', function(e) {
      if (e.target === modal) toggle(false);
    });

    input.addEventListener('input', function() {
      var query = input.value.toLowerCase();
      var items = modal.querySelectorAll('.hud-cmd-item');
      items.forEach(function(item) {
        var text = item.textContent.toLowerCase();
        item.style.display = text.indexOf(query) !== -1 ? 'flex' : 'none';
      });
    });
  });
})();
