import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { useEffect } from 'react';
import confetti from 'canvas-confetti';

interface SuccessScreenProps {
  userName?: string;
  onRestart: () => void;
}

export function SuccessScreen({ userName, onRestart }: SuccessScreenProps) {
  useEffect(() => {
    // Fire confetti multiple times
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FF1461', '#FF6B9D', '#FFC0CB', '#FF69B4'],
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FF1461', '#FF6B9D', '#FFC0CB', '#FF69B4'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();

    // Big burst at the start
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF1461', '#FF6B9D', '#FFC0CB', '#FF69B4', '#FFFFFF'],
    });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-pink-400 via-red-400 to-pink-500"
    >
      {/* Floating hearts */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 50,
          }}
          animate={{
            y: -100,
            x: Math.random() * window.innerWidth,
            rotate: 360,
          }}
          transition={{
            duration: Math.random() * 3 + 3,
            delay: Math.random() * 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <Heart
            size={Math.random() * 30 + 20}
            className="text-white opacity-70"
            fill="currentColor"
          />
        </motion.div>
      ))}

      {/* Sparkles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 2 + 1,
            delay: Math.random() * 2,
            repeat: Infinity,
          }}
        >
          <Sparkles size={20} className="text-yellow-200" />
        </motion.div>
      ))}

      {/* Main message card */}
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', duration: 0.6, delay: 0.2 }}
        className="relative z-10 bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-lg mx-4 text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
        >
          <Heart size={80} className="mx-auto text-red-500 mb-6" fill="currentColor" />
        </motion.div>

        <h1 className="text-4xl md:text-5xl mb-4">
          Yay!! 🎉💖
        </h1>

        <p className="text-2xl md:text-3xl text-pink-600 mb-6">
          {userName ? `${userName}, it's a date!` : "It's a date!"}
        </p>

        <p className="text-xl text-gray-700 mb-8">
          You won't regret it! ❤️
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRestart}
          className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-8 py-3 rounded-full text-lg shadow-lg hover:shadow-xl transition-shadow"
        >
          Play Again 💕
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
