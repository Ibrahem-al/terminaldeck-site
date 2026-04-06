import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Splits an element's text into individually-animated characters.
 * Handles <br> tags by preserving line breaks.
 */
function splitTextIntoChars(el: HTMLElement): HTMLElement[] {
  // Collect text, preserving <br> as newlines
  const html = el.innerHTML;
  const text = html.replace(/<br\s*\/?>/gi, '\n');
  const tempDiv = document.createElement('div');
  tempDiv.textContent = text;
  const rawText = tempDiv.textContent || '';

  const allChars: HTMLElement[] = [];
  el.innerHTML = '';

  const lines = rawText.split('\n');
  lines.forEach((line, lineIndex) => {
    const words = line.split(/\s+/).filter(Boolean);

    words.forEach((word, wordIndex) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'word';
      wordSpan.style.display = 'inline-block';
      wordSpan.style.whiteSpace = 'nowrap';

      for (const char of word) {
        const maskSpan = document.createElement('span');
        maskSpan.className = 'char-mask';
        maskSpan.style.overflow = 'clip';
        maskSpan.style.display = 'inline-block';
        maskSpan.style.lineHeight = '1.15';

        const charSpan = document.createElement('span');
        charSpan.className = 'char';
        charSpan.style.display = 'inline-block';
        charSpan.style.transform = 'translateY(110%)';
        charSpan.style.opacity = '0';
        charSpan.textContent = char;

        maskSpan.appendChild(charSpan);
        wordSpan.appendChild(maskSpan);
        allChars.push(charSpan);
      }

      el.appendChild(wordSpan);

      if (wordIndex < words.length - 1) {
        el.appendChild(document.createTextNode('\u00A0'));
      }
    });

    // Preserve line breaks
    if (lineIndex < lines.length - 1) {
      el.appendChild(document.createElement('br'));
    }
  });

  return allChars;
}

/**
 * Handles [data-reveal-text] elements.
 * The parent element stays visible; only child .char spans are hidden and animated.
 */
export function initRevealText(el: HTMLElement): void {
  // Ensure parent is visible (it should never be hidden)
  el.style.opacity = '1';
  el.style.visibility = 'visible';

  const chars = splitTextIntoChars(el);
  if (chars.length === 0) return;

  // Check if element is already above the fold
  const rect = el.getBoundingClientRect();
  const isAboveFold = rect.top < window.innerHeight;

  gsap.to(chars, {
    y: 0,
    opacity: 1,
    duration: 0.75,
    ease: 'power2.out',
    stagger: { amount: Math.min(0.75, chars.length * 0.02) },
    delay: isAboveFold ? 0.15 : 0,
    scrollTrigger: isAboveFold
      ? undefined // No scroll trigger for above-fold elements — play immediately
      : {
          trigger: el,
          start: '0% 90%',
          toggleActions: 'play none none none',
        },
  });
}
