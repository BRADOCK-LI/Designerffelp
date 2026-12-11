(() => {
  const video = document.querySelector('[data-hero-video]');
  const soundButton = document.querySelector('[data-video-sound]');
  const errorMessage = document.querySelector('[data-video-error]');
  if (!video || !soundButton) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let onScreen = false;
  let previewAttempted = false;
  let resumeWhenVisible = false;

  const updateSoundButton = () => {
    const audible = !video.muted && video.volume > 0;
    soundButton.textContent = audible ? 'Silenciar som' : 'Ativar som';
    soundButton.setAttribute('aria-pressed', String(audible));
  };

  // A rejected autoplay request leaves the native play controls available.
  const playVideo = () => {
    const playing = video.play();
    if (playing) playing.catch(() => {});
  };

  soundButton.hidden = false;
  updateSoundButton();
  video.addEventListener('volumechange', updateSoundButton);
  soundButton.addEventListener('click', () => {
    const enableSound = video.muted || video.volume === 0;
    video.muted = !enableSound;
    if (enableSound && video.volume === 0) video.volume = 1;
    updateSoundButton();
    // Play directly within the visitor's gesture so browsers can allow audio.
    if (enableSound && video.paused) playVideo();
  });

  const updatePlayback = () => {
    const visible = onScreen && !document.hidden;
    if (!visible) {
      if (!video.paused) {
        resumeWhenVisible = true;
        video.pause();
      }
      return;
    }

    if (reducedMotion.matches) return;
    if (resumeWhenVisible) {
      resumeWhenVisible = false;
      playVideo();
    } else if (!previewAttempted) {
      previewAttempted = true;
      playVideo();
    }
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      updatePlayback();
    }, { threshold: 0.15 });
    observer.observe(video);
    document.addEventListener('visibilitychange', updatePlayback);
  }

  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) {
      resumeWhenVisible = false;
      video.pause();
    }
  });

  const showError = () => {
    if (errorMessage) errorMessage.hidden = false;
    soundButton.hidden = true;
  };
  video.addEventListener('error', showError);
  video.querySelector('source')?.addEventListener('error', showError);
  if (video.error) showError();
})();
