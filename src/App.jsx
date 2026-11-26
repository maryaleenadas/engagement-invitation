
import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Envelope from "./components/Envelope/Envelope";
import RingExchange from "./components/RingExchange/RingExchange";
import InvitationReveal from "./pages/InvitationReveal";

import "./index.css";
import "./styles/background-couple.css";
import "./App.css";


function App() {
  const [scene, setScene] = useState("envelope");
  const [musicOn, setMusicOn] = useState(false);

  const audioRef = useRef(null);

  // Start music when the envelope is opened
  const startMusic = () => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = 0.25;

    audio.play()
      .then(() => setMusicOn(true))
      .catch((error) => {
        console.log("Music playback was blocked:", error);
        setMusicOn(false);
      });
  };

  // Toggle music on and off
  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setMusicOn(true);
      } catch (error) {
        console.log("Unable to play music:", error);
        setMusicOn(false);
      }
    } else {
      audio.pause();
      setMusicOn(false);
    }
  };

  return (
    <>
      {/* One audio player shared across all scenes */}
      <audio
        ref={audioRef}
        src="/audio/soft-romantic.mp3"
        loop
        preload="auto"
      />

      {/* Floating music control */}
      <button
        className="music-toggle"
        onClick={toggleMusic}
        aria-label={musicOn ? "Turn music off" : "Turn music on"}
        aria-pressed={musicOn}
      >
        <span className="music-icon">
          {musicOn ? "♫" : "♪"}
        </span>

        <span>
          {musicOn ? "Music On" : "Music Off"}
        </span>
      </button>

      <main>
        <AnimatePresence mode="wait" initial={false}>

          {scene === "envelope" && (
            <motion.div
              key="envelope"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Envelope
                onStartMusic={startMusic}
                onOpen={() => setScene("rings")}
              />
            </motion.div>
          )}

          {scene === "rings" && (
            <motion.div
              key="rings"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <RingExchange
                onComplete={() => setScene("invitation")}
              />
            </motion.div>
          )}

          {scene === "invitation" && (
            <motion.div
              key="invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
            >
              <InvitationReveal />
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </>
  );
}

export default App;