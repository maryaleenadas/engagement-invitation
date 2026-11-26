

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Envelope.css";

function Envelope({ onOpen , onStartMusic }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;

      // Start music immediately from the user's click
      onStartMusic?.();


    setIsOpening(true);

    setTimeout(() => {
      onOpen();
    }, 2600);
  };

  return (
    <section className="envelope-screen">
      <div className="envelope-decoration decoration-one">✿</div>
      <div className="envelope-decoration decoration-two">♡</div>
      <div className="envelope-decoration decoration-three">✧</div>

      <div className="envelope-heading">
        <p>A SPECIAL INVITATION</p>
        <h1>
          A little story,<br />
          a beautiful beginning...
        </h1>
        <span>With love, we invite you to celebrate.</span>
      </div>

      <div
        className={`envelope-wrapper ${isOpening ? "opening" : ""}`}
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        aria-label="Open the invitation envelope"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleOpen();
          }
        }}
      >
        <div className="envelope">
          <div className="envelope-back"></div>

          <div className="letter">
            <div className="letter-content">
              <span>YOU ARE INVITED</span>
              <h2>With Love ♡</h2>
              <p>A beautiful new chapter begins...</p>
              <div className="letter-flower">❀</div>
            </div>
          </div>

          <div className="envelope-front"></div>

          <div className="envelope-flap"></div>

          <div className="wax-seal">
            <span className="seal-heart">♡</span>
            <span className="seal-crack"></span>
            <i className="seal-particle particle-one"></i>
            <i className="seal-particle particle-two"></i>
            <i className="seal-particle particle-three"></i>
            <i className="seal-particle particle-four"></i>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {!isOpening && (
          <motion.button
            className="open-invitation"
            onClick={handleOpen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            Tap to open <span>♡</span>
          </motion.button>
        )}
      </AnimatePresence>

      <p className="envelope-footer">MADE WITH LOVE</p>
    </section>
  );
}

export default Envelope;
