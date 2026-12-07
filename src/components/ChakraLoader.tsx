import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface ChakraLoaderProps {
  onComplete: () => void;
}

export function ChakraLoader({ onComplete }: ChakraLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1150);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="chakra-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#08090C] px-6"
          role="status"
          aria-label="Opening portfolio"
        >
          <div className="relative flex items-center justify-center">
            {/* Outer rotating seal ring */}
            <motion.svg
              viewBox="0 0 160 160"
              className="h-32 w-32 text-[#E86A28]/70"
              fill="none"
              initial={{ rotate: -30, opacity: 0, scale: 0.9 }}
              animate={{ rotate: 90, opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
            >
              <circle
                cx="80"
                cy="80"
                r="72"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="6 8"
              />
              <circle cx="80" cy="80" r="58" stroke="rgba(244,241,234,0.18)" strokeWidth="1" />
            </motion.svg>

            {/* Leaf-inspired spiral motif */}
            <motion.svg
              viewBox="0 0 100 100"
              className="absolute h-16 w-16 text-[#F4F1EA]"
              fill="none"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
            >
              <motion.path
                d="M52 24 C68 24 77 36 75 51 C73 66 60 75 46 73 C33 71 26 60 29 48 C32 38 41 33 50 35 C58 37 61 44 59 51 C57 56 51 58 46 55"
                stroke="#E86A28"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M73 54 L87 45"
                stroke="#F4F1EA"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, delay: 0.55 }}
              />
            </motion.svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-6 text-center"
          >
            <p className="font-display text-lg tracking-[0.22em] text-[#F4F1EA]">NITHIN BABU</p>
            <p className="mt-1.5 text-xs tracking-wide text-[#A1A6B3]">
              Creativity · Technology · Continuous Learning
            </p>
          </motion.div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="mt-8 text-xs text-[#A1A6B3] underline-offset-4 transition-colors hover:text-[#F4F1EA] hover:underline"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
