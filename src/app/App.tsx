import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Heart, Volume2, VolumeX } from 'lucide-react';
import { FloatingHearts } from './components/FloatingHearts';
import { SuccessScreen } from './components/SuccessScreen';

const teasingMessages = [
  "Can you be my Valentine? 🥺💘",
  "Hoiii, if you don't say yes already, I will sulk 😤",
  "For real, you're taking sooo looong!!",
  "Hmmmpp 😒",
  "Don't wanna oii…",
  "You're missing out!",
  "You really don't love me anymore… 💔",
  "You didn't love me anymore… 😔",
  "Click it now!!",
  "Hoiii!!",
  "Okay fine!!! I'm sulking now. Whole day. No talking. No smiling. Just pouting 😤💔",
];

type Difficulty = 'easy' | 'normal' | 'hard';

export default function App() {
  const [attemptCount, setAttemptCount] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [yesButtonScale, setYesButtonScale] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [userName, setUserName] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const buttonAreaRef = useRef<HTMLDivElement>(null);

  // Calculate movement speed based on difficulty
  const getMovementSpeed = () => {
    switch (difficulty) {
      case 'easy':
        return 0.3;
      case 'normal':
        return 0.2;
      case 'hard':
        return 0.1;
      default:
        return 0.2;
    }
  };

  const moveNoButton = () => {
    if (!buttonAreaRef.current || !noButtonRef.current) return;

    const container = buttonAreaRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate safe boundaries
    const maxX = container.width - button.width - 20;
    const maxY = container.height - button.height - 20;

    // Generate random position within boundaries
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    setNoButtonPosition({ x: newX, y: newY });

    // Update message and counters
    setAttemptCount((prev) => prev + 1);
    setMessageIndex((prev) => (prev + 1) % teasingMessages.length);
    setYesButtonScale((prev) => Math.min(prev + 0.1, 2));
  };

  const handleYesClick = () => {
    setShowSuccess(true);
  };

  const handleRestart = () => {
    setShowSuccess(false);
    setAttemptCount(0);
    setMessageIndex(0);
    setYesButtonScale(1);
    setNoButtonPosition({ x: 0, y: 0 });
  };

  if (showSuccess) {
    return <SuccessScreen userName={userName} onRestart={handleRestart} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-white overflow-hidden relative flex items-center justify-center p-4">
      {/* Floating hearts background */}
      <FloatingHearts />

      {/* Main card container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl md:text-5xl mb-3">Hey 💖</h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 25 }}
            className="text-xl md:text-2xl text-pink-600"
          >
            Can you be my Valentine? 🥺
          </motion.p>
        </div>

        {/* Message card */}
        <motion.div
          key={messageIndex}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-r from-pink-50 to-red-50 rounded-2xl p-6 mb-6 text-center"
        >
          <p className="text-lg md:text-xl text-gray-800">
            {teasingMessages[messageIndex]}
          </p>
        </motion.div>

        {/* Controls */}
        <div className="space-y-3 mb-6">
          <input
            type="text"
            placeholder="Your name (optional)"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full px-4 py-2 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none transition-colors"
          />

          <div className="flex items-center gap-3">
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty)}
              className="flex-1 px-4 py-2 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none transition-colors bg-white"
            >
              <option value="easy">Easy 😇</option>
              <option value="normal">Normal 😏</option>
              <option value="hard">Hard 😈</option>
            </select>

            <button
              onClick={() => setMusicEnabled(!musicEnabled)}
              className="p-2 rounded-xl border-2 border-pink-200 hover:border-pink-400 transition-colors bg-white"
              aria-label="Toggle music"
            >
              {musicEnabled ? (
                <Volume2 className="w-6 h-6 text-pink-600" />
              ) : (
                <VolumeX className="w-6 h-6 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* Button area */}
        <div
          ref={buttonAreaRef}
          className="relative h-64 mb-6 rounded-2xl border-2 border-dashed border-pink-200 bg-pink-50/50"
        >
          {/* YES button */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <motion.button
              whileHover={{ scale: yesButtonScale * 1.05 }}
              whileTap={{ scale: yesButtonScale * 0.95 }}
              animate={{
                scale: [yesButtonScale, yesButtonScale * 1.1, yesButtonScale],
                boxShadow: [
                  '0 0 20px rgba(236, 72, 153, 0.5)',
                  '0 0 40px rgba(236, 72, 153, 0.8)',
                  '0 0 20px rgba(236, 72, 153, 0.5)',
                ],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              onClick={handleYesClick}
              style={{
                transform: `scale(${yesButtonScale})`,
              }}
              className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-8 py-3 rounded-full text-lg shadow-lg hover:shadow-2xl transition-shadow"
            >
              <span className="flex items-center gap-2">
                Yes 💖
              </span>
            </motion.button>
          </div>

          {/* NO button */}
          <motion.button
            ref={noButtonRef}
            animate={{
              x: noButtonPosition.x,
              y: noButtonPosition.y,
            }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 20,
              duration: getMovementSpeed(),
            }}
            onMouseEnter={moveNoButton}
            onClick={moveNoButton}
            onTouchStart={moveNoButton}
            className="absolute top-4 left-4 bg-gray-300 text-gray-700 px-6 py-2 rounded-full text-base hover:bg-gray-400 transition-colors touch-none"
          >
            No 😅
          </motion.button>
        </div>

        {/* Attempt counter */}
        {attemptCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-pink-600 text-lg">
              You've tried to say no <span className="font-bold">{attemptCount}</span>{' '}
              {attemptCount === 1 ? 'time' : 'times'}! 😏
            </p>
          </motion.div>
        )}
      </motion.div>

      {/* Sparkles decoration */}
      <div className="fixed inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-pink-300 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              delay: Math.random() * 5,
              repeat: Infinity,
            }}
          />
        ))}
      </div>
    </div>
  );
}
