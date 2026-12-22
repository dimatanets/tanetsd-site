// Progressive enhancement only: play case videos while they are on screen.
// Without this script every page still shows all content and the video posters.
(() => {
  const videos = document.querySelectorAll('video');
  if (!videos.length || !('IntersectionObserver' in window)) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set();

  const update = (video) => {
    if (visible.has(video) && !reduced.matches) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
      update(target);
    }
  }, { threshold: 0.25 });

  videos.forEach((video) => observer.observe(video));
  reduced.addEventListener('change', () => videos.forEach(update));
})();
