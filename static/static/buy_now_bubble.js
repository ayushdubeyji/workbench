// buy_now_bubble.js - Interactive floating kit bubble
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.floating-buy-bubble')) return;
    var bubble = document.createElement('a');
    bubble.className = 'floating-buy-bubble';
    bubble.href = '/megaseries/';
    bubble.innerHTML = `
      <span class="pulse-dot"></span>
      <span class="bubble-label">Physical AI Megaseries & Rover Course &rarr;</span>
    `;
    document.body.appendChild(bubble);
  });
})();
