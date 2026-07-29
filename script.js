document.addEventListener('DOMContentLoaded', () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cover = document.getElementById('cover');
  const headline = cover?.querySelector('.cover-headline');
  const entryOverlay = document.getElementById('entry-overlay');

  // Prepare cover headline letters in advance (do not animate yet)
  if (cover && headline && !reducedMotion) {
    const chars = [...headline.textContent.trim()];
    headline.textContent = '';
    chars.forEach((char, i) => {
      const span = document.createElement('span');
      span.className = 'intro-pop';
      span.textContent = char === ' ' ? ' ' : char;
      span.style.setProperty('--i', i);
      headline.appendChild(span);
    });
  }

  const startIntro = () => {
    cover?.classList.remove('intro-loading');
    cover?.classList.add('intro-run');
  };

  let isOpening = false;

  const enterSite = () => {
    if (!entryOverlay || isOpening) return;
    isOpening = true;
    entryOverlay.classList.add('is-open');

    // Let heart split + gates slide, then remove overlay and start cover intro
    setTimeout(() => {
      entryOverlay.classList.add('is-hidden');
      startIntro();
    }, reducedMotion ? 0 : 1100);
  };

  // Entry pendant interaction
  if (entryOverlay) {
    entryOverlay.addEventListener('click', enterSite);
    entryOverlay.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        enterSite();
      }
    });
  }

  // Reduced motion: skip gate animation and show cover immediately
  if (reducedMotion) {
    entryOverlay?.classList.add('is-hidden');
    startIntro();
  }

  const revealItems = document.querySelectorAll('.reveal');

  if (reducedMotion) {
    revealItems.forEach(el => el.classList.add('in-view'));
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealItems.forEach(el => observer.observe(el));
  }

  // Envelope reveal
  document.querySelectorAll('.envelope').forEach(env => {
    const open = () => env.classList.toggle('open');
    env.addEventListener('click', open);
    env.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  // Video unmute toggle
  const video = document.getElementById('film-video');
  const toggle = document.getElementById('video-toggle');
  if (video && toggle) {
    toggle.addEventListener('click', () => {
      video.muted = !video.muted;
      toggle.textContent = video.muted ? '🔇 tap to unmute' : '🔊 tap to mute';
    });
  }

  // Optional tape flicker on hover
  document.querySelectorAll('[class*="tape-"]').forEach(tape => {
    tape.addEventListener('mouseenter', () => {
      if (!reducedMotion) {
        tape.classList.add('tape-wiggle');
      }
    });
    tape.addEventListener('animationend', () => tape.classList.remove('tape-wiggle'));
  });
});
