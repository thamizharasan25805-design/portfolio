document.addEventListener('DOMContentLoaded', () => {
  const transitionEl = document.querySelector('.transition');
  const panels = document.querySelectorAll('.panel');

  // Fade out transition on page load
  setTimeout(() => {
    transitionEl.classList.remove('is-active');
    transitionEl.classList.add('fade-out');
  }, 300);

  // Add transition effect on panel clicks
  panels.forEach((panel) => {
    panel.addEventListener('click', (e) => {
      const targetPage = panel.getAttribute('href');
      if (!targetPage) return;

      e.preventDefault();

      // Show transition
      transitionEl.classList.remove('fade-out');
      transitionEl.classList.add('is-active');

      // Navigate after animation
      setTimeout(() => {
        window.location.href = targetPage;
      }, 600);
    });
  });
});
window.onload = () => {
  const transition_el = document.querySelector('.transition');
  const anchors = document.querySelectorAll('a');
  const runner = document.querySelector('.cartoon-runner');

  // Fade-in effect when page loads
  setTimeout(() => {
    transition_el.classList.remove('is-active');
  }, 400);

  // Page leave with cartoon run
  anchors.forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = anchor.href;

      if (target.includes(window.location.hostname)) {
        e.preventDefault();

        // Show cartoon runner
        runner.style.display = 'block';
        // Run only for internal links
        if (target.includes(window.location.hostname)) {
          e.preventDefault();
          transition_el.classList.add('is-active');

          setTimeout(() => {
            window.location.href = target;
          }, 700); // match CSS transition time
        }
      }
    });
  });
};
