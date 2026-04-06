import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Handles [data-fade] and [data-fade="up"] elements.
 */
export function initFade(el: HTMLElement): void {
  const variant = el.getAttribute('data-fade') || 'in';

  // Check if element is already above the fold
  const rect = el.getBoundingClientRect();
  const isAboveFold = rect.top < window.innerHeight;

  const fromVars: gsap.TweenVars = { autoAlpha: 0 };
  if (variant === 'up') {
    fromVars.y = 30;
  }
  gsap.set(el, fromVars);

  const toVars: gsap.TweenVars = {
    autoAlpha: 1,
    duration: 1,
    ease: 'power2.out',
  };

  if (variant === 'up') {
    toVars.y = 0;
  }

  if (isAboveFold) {
    // Play immediately for elements already in view
    toVars.delay = 0.2;
    gsap.to(el, toVars);
  } else {
    toVars.scrollTrigger = {
      trigger: el,
      start: '0% 90%',
      toggleActions: 'play none none none',
    };
    gsap.to(el, toVars);
  }
}
