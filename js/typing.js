/**
 * typing.js - Typewriter animation for the hero subtitle.
 * Fixed: off-by-one bug when charIndex hits 0 while deleting.
 */
(function () {
  const WORDS = [
    'Full Stack Developer',
    'UI/UX Designer',
    'JavaScript Expert',
    'Problem Solver',
    'Open Source Contributor',
  ];

  const TYPING_SPEED  = 100;  /* ms per character when typing */
  const DELETE_SPEED  = 60;   /* ms per character when deleting */
  const PAUSE_AFTER   = 1800; /* ms pause at end of word */
  const PAUSE_BETWEEN = 400;  /* ms pause before typing next word */

  let wordIndex  = 0;
  let charIndex  = 0;
  let isDeleting = false;

  document.addEventListener('DOMContentLoaded', () => {
    const typedEl = document.getElementById('typedText');
    if (!typedEl) return;

    function tick() {
      const word = WORDS[wordIndex];

      if (isDeleting) {
        charIndex--;
        typedEl.textContent = word.substring(0, charIndex);

        if (charIndex === 0) {
          /* Word fully deleted — move to next word */
          isDeleting = false;
          wordIndex  = (wordIndex + 1) % WORDS.length;
          setTimeout(tick, PAUSE_BETWEEN);
          return;
        }

        setTimeout(tick, DELETE_SPEED);
      } else {
        charIndex++;
        typedEl.textContent = word.substring(0, charIndex);

        if (charIndex === word.length) {
          /* Word fully typed — pause then start deleting */
          setTimeout(() => {
            isDeleting = true;
            tick();
          }, PAUSE_AFTER);
          return;
        }

        setTimeout(tick, TYPING_SPEED);
      }
    }

    /* Initial delay before the first word starts */
    setTimeout(tick, 1000);
  });
})();
