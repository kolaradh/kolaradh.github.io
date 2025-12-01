
(function(){
  'use strict';

  const sound = {
    65:"http://carolinegabriel.com/demo/js-keyboard/sounds/040.wav", // A
    87:"http://carolinegabriel.com/demo/js-keyboard/sounds/041.wav", // W
    83:"http://carolinegabriel.com/demo/js-keyboard/sounds/042.wav", // S
    69:"http://carolinegabriel.com/demo/js-keyboard/sounds/043.wav", // E
    68:"http://carolinegabriel.com/demo/js-keyboard/sounds/044.wav", // D
    70:"http://carolinegabriel.com/demo/js-keyboard/sounds/045.wav", // F
    84:"http://carolinegabriel.com/demo/js-keyboard/sounds/046.wav", // T
    71:"http://carolinegabriel.com/demo/js-keyboard/sounds/047.wav", // G
    89:"http://carolinegabriel.com/demo/js-keyboard/sounds/048.wav", // Y
    72:"http://carolinegabriel.com/demo/js-keyboard/sounds/049.wav", // H
    85:"http://carolinegabriel.com/demo/js-keyboard/sounds/050.wav", // U
    74:"http://carolinegabriel.com/demo/js-keyboard/sounds/051.wav", // J
    75:"http://carolinegabriel.com/demo/js-keyboard/sounds/052.wav", // K
    79:"http://carolinegabriel.com/demo/js-keyboard/sounds/053.wav", // O
    76:"http://carolinegabriel.com/demo/js-keyboard/sounds/054.wav", // L
    80:"http://carolinegabriel.com/demo/js-keyboard/sounds/055.wav", // P
    186:"http://carolinegabriel.com/demo/js-keyboard/sounds/056.wav" // ;
  };

  const codeToKeyId = {
    65:'w1', 87:'b1', 83:'w2', 69:'b2',
    68:'w3', 70:'w4', 84:'b3', 71:'w5',
    89:'b4', 72:'w6', 85:'b5', 74:'w7',
    75:'w8', 79:'b6', 76:'w9', 80:'b7',
    186:'w10'
  };

  const piano = document.getElementById('piano');
  const awakening = document.getElementById('awakening');
  const creepy = document.getElementById('creepy');
  let disabled = false;

  function playSound(code){
    const url = sound[code];
    if (!url) return;
    const a = new Audio(url);
    a.currentTime = 0;
    void a.play().catch(()=>{});
  }

  // Keyboard press → highlight key + sound
  window.addEventListener('keydown', e => {
    if (disabled) return;
    const code = e.keyCode || e.which;
    const id = codeToKeyId[code];
    if (!id) return;
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
    playSound(code);
    trackSecret(e.key);
  });

  // Keyboard release → remove highlight
  window.addEventListener('keyup', e => {
    const code = e.keyCode || e.which;
    const id = codeToKeyId[code];
    if (!id) return;
    const el = document.getElementById(id);
    if (el) el.classList.remove('active');
  });

  // Mouse press → sound and glow
  if (piano){
    piano.addEventListener('mousedown', e => {
      if (disabled) return;
      const key = e.target.closest('.key');
      if (!key) return;
      key.classList.add('active');

      const code = parseInt(key.dataset.code, 10);
      if (code){
        playSound(code);
        const ch = String.fromCharCode(code).toLowerCase();
        if (/^[a-z]$/.test(ch)) trackSecret(ch);
      }
    });
  }

  // Mouse release → reset visuals
  window.addEventListener('mouseup', () => {
    document.querySelectorAll('.key.active').forEach(k => k.classList.remove('active'));
  });

  // Easter Egg: “weseeyou”
  const SECRET = 'weseeyou';
  let buffer = '';
  function trackSecret(char){
    const k = (char || '').toLowerCase();
    buffer += k;
    if (buffer.length > SECRET.length) buffer = buffer.slice(-SECRET.length);
    if (buffer === SECRET) awaken();
  }

  function awaken() {
    disabled = true;

    if (piano) {
      piano.classList.add("fading");
      setTimeout(() => piano.classList.add("hidden"), 800);
    }

    if (awakening) {
      awakening.classList.add("show");
    }

    if (creepy) {
      creepy.currentTime = 0;
      creepy.play().catch(() => {});
    }
  }
})();