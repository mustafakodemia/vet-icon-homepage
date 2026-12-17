import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * Reusable scroll-reveal wrapper with staggered delay support.
 */
export function Reveal({
  children,
  as: Component = 'div',
  variant = 'up',
  delayMs = 0,
  className = '',
  ...rest
}) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <Component
      ref={ref}
      className={`reveal reveal--${variant} ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delayMs}ms` }}
      {...rest}
    >
      {children}
    </Component>
  );
}
