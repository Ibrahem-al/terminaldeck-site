import React, { useEffect, useState, useRef } from 'react';
import { Logo } from '../shared/Logo';
import './Preloader.css';

interface Props {
  onComplete: () => void;
}

export const Preloader: React.FC<Props> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const dismissed = useRef(false);

  useEffect(() => {
    // Lock scroll while loading
    document.documentElement.classList.add('no-scroll');

    const dismiss = () => {
      if (dismissed.current) return;
      dismissed.current = true;
      setFading(true);
      document.documentElement.classList.add('loaded');
      document.documentElement.classList.remove('no-scroll');

      setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 900);
    };

    // Dismiss when fonts loaded (with small delay for smoothness)
    document.fonts.ready.then(() => {
      setTimeout(dismiss, 600);
    });

    // Safety timeout: always dismiss after 3s
    const timer = setTimeout(dismiss, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div className={`preloader ${fading ? 'preloader--fading' : ''}`}>
      <div className="preloader__inner">
        <div className="preloader__logo">
          <Logo size="lg" showText={false} />
        </div>
        <div className="preloader__text">
          Terminal<span>Deck</span>
        </div>
        <div className="preloader__cursor" />
        <div className="preloader__loading">Loading...</div>
      </div>
    </div>
  );
};
