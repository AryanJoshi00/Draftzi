import { useEffect, useRef, useState } from 'react';

export const useScrollAnimation = (options = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true,
    stagger = false,
    staggerDelay = 60
  } = options;

  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && (!triggerOnce || !hasTriggered)) {
          setIsVisible(true);
          setHasTriggered(true);
          
          // Handle staggered animations for child elements
          if (stagger && ref.current) {
            const children = ref.current.querySelectorAll('.stagger-item');
            children.forEach((child, index) => {
              child.style.animationDelay = `${index * staggerDelay}ms`;
              child.classList.add('animate-in');
            });
          }
          
          if (triggerOnce) {
            observer.unobserve(entry.target);
          }
        } else if (!entry.isIntersecting && !triggerOnce) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce, stagger, staggerDelay, hasTriggered]);

  return [ref, isVisible];
};
