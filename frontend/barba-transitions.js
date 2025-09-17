// Barba.js page transition with GSAP white overlay slide from bottom to top
// Requires: barba.js, gsap

document.addEventListener('DOMContentLoaded', function() {
  // Create overlay if not already present
  if (!document.querySelector('.barba-transition-overlay')) {
    const overlay = document.createElement('div');
    overlay.className = 'barba-transition-overlay';
    document.body.appendChild(overlay);
  }

  // Barba initialization
  if (window.barba) {
    barba.init({
      transitions: [
        {
          name: 'overlay-slide',
          async leave(data) {
            await overlayIn();
            data.current.container.remove();
          },
          async enter(data) {
            await overlayOut();
            const namespace = data.next.namespace;
            reinitPageScripts(namespace);
          },
          async once(data) {
            await overlayOut();
            const namespace = data.next.namespace;
            reinitPageScripts(namespace);
          }
        }
      ]
    });
  }

  function overlayIn() {
    return new Promise(resolve => {
      const overlay = document.querySelector('.barba-transition-overlay');
      gsap.set(overlay, { y: '100%', display: 'block' });
      gsap.to(overlay, {
        y: '0%',
        duration: 0.7,
        ease: 'power2.inOut',
        onComplete: resolve
      });
    });
  }

  function overlayOut() {
    return new Promise(resolve => {
      const overlay = document.querySelector('.barba-transition-overlay');
      gsap.to(overlay, {
        y: '-100%',
        duration: 0.7,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.set(overlay, { display: 'none', y: '100%' });
          resolve();
        }
      });
    });
  }
});
