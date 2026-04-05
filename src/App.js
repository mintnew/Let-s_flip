import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import "./App.css";

// Import local sound
import coinSound from "./assets/coin-flip.mp3";

export default function App() {
  const [result, setResult] = useState(null);
  const [flipping, setFlipping] = useState(false);
  const flipSoundRef = useRef(null);

  const flipCoin = () => {
    setFlipping(true);

    // Play local sound
    if (!flipSoundRef.current) {
      flipSoundRef.current = new Audio(coinSound);
    }
    flipSoundRef.current.currentTime = 0;
    flipSoundRef.current.play().catch((err) => console.log("Audio error:", err));

    // Flip logic
    setTimeout(() => {
      const res = Math.random() < 0.5 ? "Heads" : "Tails";
      setResult(res);
      setFlipping(false);
    }, 1500);
  };

  return (
    <div
      className="app"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070')",
      }}
    >
      <div className="container">
        <h1>🍀 Coin Flip Game</h1>
        <motion.div
          animate={{ rotateY: flipping ? 1800 : 0 }}
          transition={{ duration: 1.5 }}
          className="coin"
        >
          {result || "?"}
        </motion.div>
        <button onClick={flipCoin} disabled={flipping}>
          {flipping ? "Flipping..." : "Flip Coin"}
        </button>
        {result && <p>Result: {result}</p>}
      </div>
    </div>
  );
}