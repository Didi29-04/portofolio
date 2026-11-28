import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const INTERACTIVE_SELECTOR = 'a, button, input, textarea, [role="button"]';

const Cursor = () => {
  const cursorRef = useRef(null);
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springX = useSpring(rawX, { stiffness: 450, damping: 32, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    const handleMove = (event) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);

      if (cursorRef.current) {
        const isInteractive = Boolean(event.target?.closest?.(INTERACTIVE_SELECTOR));
        cursorRef.current.classList.toggle('is-pointer', isInteractive);
      }
    };

    const handleLeave = () => {
      rawX.set(-100);
      rawY.set(-100);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [rawX, rawY]);

  return (
    <motion.div
      ref={cursorRef}
      className="studio-cursor"
      style={{ x: springX, y: springY }}
      aria-hidden="true"
    />
  );
};

export default Cursor;
