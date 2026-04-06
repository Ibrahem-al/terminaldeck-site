import React from 'react';

interface Props {
  id: string;
  theme?: 'dark' | 'light';
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
  fullHeight?: boolean;
}

const themeBg = {
  dark: '#0f0f1a',
  light: '#f5f5f5',
};

export const Section: React.FC<Props> = ({ id, theme = 'dark', className = '', children, style, fullHeight }) => {
  return (
    <section
      id={id}
      data-theme={theme}
      className={className}
      style={{
        position: 'relative',
        padding: `var(--section-padding) 0`,
        overflow: 'hidden',
        background: themeBg[theme],
        color: theme === 'light' ? '#1a1a2e' : '#e0e0e0',
        ...(fullHeight ? { minHeight: '100vh', display: 'flex', alignItems: 'center' } : {}),
        ...style,
      }}
    >
      {children}
    </section>
  );
};
