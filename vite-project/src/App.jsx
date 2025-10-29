import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import './App.css';

function App() {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  return (
    <div className="App">
      {/* Syurpriz confetti */}
      <Confetti width={windowSize.width} height={windowSize.height} numberOfPieces={300} />

      <motion.h1
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="title"
      >
        🎉 Happy Birthday AUNTY! 🎉
      </motion.h1>

      <p className="message">Bu siz uchun kichik syurpriz 🎁</p>

      

      <motion.button
        className="btn"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => alert("Hurmatli Xola, tug'ilgan kuningiz bilan tabriklayman.Sog'-salomat bo'ling. Barcha niyyatlarizga erishing.  Allohdan ikki dunyo ofiyatini tilayman. Yana bir bor tug'ilgan kuningiz bilan🎉")}
      >
        Manga bosing! 🎁
      </motion.button>
    </div>
  );
}

export default App;
