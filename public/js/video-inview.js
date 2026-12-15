// Play a looping video only while it is on screen. A post with a dozen
// of them otherwise fetches and decodes every one at once. Applies to a
// video with autoplay (paused when it scrolls away) and to one marked
// data-inview, which carries preload="none" and a poster so nothing of
// it loads until it is scrolled to.
(function () {
  if (!('IntersectionObserver' in window)) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var video = entry.target;
      if (entry.isIntersecting) {
        var playing = video.play();
        if (playing && playing.catch) playing.catch(function () {});
      } else {
        video.pause();
      }
    });
  }, { rootMargin: '200px 0px' });
  document.querySelectorAll('video[autoplay], video[data-inview]').forEach(function (video) {
    observer.observe(video);
  });
})();
