
import { useEffect } from "react";
import { motion } from "framer-motion";
import "./RingExchange.css";

function RingExchange({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 8500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <section className="ring-scene">

      <div className="ring-scene-heading">
        <p>A PROMISE OF FOREVER</p>
        <h1>And so, their forever begins...</h1>
        <span>Two hearts, one beautiful promise.</span>
      </div>

      <div className="ring-art">
        <svg
          viewBox="0 0 900 530"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Two hands gently meeting with an engagement ring"
        >
          <defs>
            <radialGradient id="ringGlow">
              <stop offset="0%" stopColor="#fffdf4" />
              <stop offset="100%" stopColor="#edccd3" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="leftSleeve" x2="0" y2="1">
              <stop offset="0%" stopColor="#d8a8b3" />
              <stop offset="100%" stopColor="#bd8997" />
            </linearGradient>

            <linearGradient id="rightSleeve" x2="0" y2="1">
              <stop offset="0%" stopColor="#f1d5d8" />
              <stop offset="100%" stopColor="#d9afb9" />
            </linearGradient>

            <linearGradient id="skin" x2="0" y2="1">
              <stop offset="0%" stopColor="#f2cbb9" />
              <stop offset="100%" stopColor="#dba894" />
            </linearGradient>
          </defs>

          {/* Gentle glow */}
          <circle
            cx="450"
            cy="365"
            r="175"
            fill="url(#ringGlow)"
          />

          {/* LEFT HAND */}
          <motion.g
            initial={{ x: -350, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{
              duration: 2.1,
              delay: 0.4,
              ease: [0.22, 1, 0.36, 1]
            }}
          >
            {/* Sleeve */}
            <path
              d="M0 270 C92 266 166 282 231 306
                 L290 332 L266 416
                 C178 390 91 396 0 420 Z"
              fill="url(#leftSleeve)"
            />

            {/* Sleeve cuff */}
            <path
              d="M214 298 C241 305 264 316 291 333
                 L273 397 C248 387 225 379 199 375 Z"
              fill="#f8e8e8"
              stroke="#d4a9b1"
              strokeWidth="3"
            />

            {/* Hand */}
            <path
              d="M267 317 C297 309 325 321 355 334
                 L423 363 C447 372 463 387 458 402
                 C453 417 435 421 417 412
                 L361 388 C341 379 324 381 303 390
                 L276 402 C252 410 231 397 226 379
                 C219 356 239 325 267 317 Z"
              fill="url(#skin)"
              stroke="#c89282"
              strokeWidth="2"
            />

            {/* Hand details */}
            <path
              d="M360 344 C390 345 415 359 436 377"
              stroke="#c58f80"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />

            <path
              d="M344 364 C371 368 397 386 419 402"
              stroke="#c58f80"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </motion.g>

          {/* RIGHT HAND */}
          <motion.g
            initial={{ x: 350, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{
              duration: 2.1,
              delay: 0.6,
              ease: [0.22, 1, 0.36, 1]
            }}
          >
            <g transform="translate(900 0) scale(-1 1)">
              {/* Sleeve */}
              <path
                d="M0 270 C92 266 166 282 231 306
                   L290 332 L266 416
                   C178 390 91 396 0 420 Z"
                fill="url(#rightSleeve)"
              />

              {/* Sleeve cuff */}
              <path
                d="M214 298 C241 305 264 316 291 333
                   L273 397 C248 387 225 379 199 375 Z"
                fill="#fff0ed"
                stroke="#d5aab0"
                strokeWidth="3"
              />

              {/* Hand */}
              <path
                d="M267 317 C297 309 325 321 355 334
                   L423 363 C447 372 463 387 458 402
                   C453 417 435 421 417 412
                   L361 388 C341 379 324 381 303 390
                   L276 402 C252 410 231 397 226 379
                   C219 356 239 325 267 317 Z"
                fill="url(#skin)"
                stroke="#c89282"
                strokeWidth="2"
              />

              {/* Hand details */}
              <path
                d="M360 344 C390 345 415 359 436 377"
                stroke="#c58f80"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />

              <path
                d="M344 364 C371 368 397 386 419 402"
                stroke="#c58f80"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            </g>
          </motion.g>

          {/* ENGAGEMENT RING */}
          <motion.g
            initial={{
              y: -180,
              opacity: 0,
              scale: 0.3,
              rotate: -35
            }}
            animate={{
              y: 0,
              opacity: 1,
              scale: 1,
              rotate: 0
            }}
            transition={{
              type: "spring",
              stiffness: 85,
              damping: 11,
              delay: 2.65
            }}
            style={{ transformOrigin: "450px 380px" }}
          >
            <ellipse
              cx="450"
              cy="378"
              rx="15"
              ry="10"
              fill="none"
              stroke="#c99d49"
              strokeWidth="7"
            />

            <path
              d="M438 365 L450 350 L462 365 L450 373 Z"
              fill="#fff9df"
              stroke="#d5b365"
              strokeWidth="2"
            />

            <path
              d="M450 350 L446 365 L450 373 L454 365 Z"
              fill="#e6c477"
            />
          </motion.g>

          {/* RING SPARKLES */}
          <motion.g
            initial={{ opacity: 0, scale: 0.2 }}
            animate={{ opacity: [0, 1, 0.7, 1], scale: [0.2, 1.3, 1] }}
            transition={{ delay: 3.8, duration: 1.5 }}
            style={{ transformOrigin: "450px 350px" }}
          >
            <path
              d="M450 317 L456 337 L476 343
                 L456 349 L450 369
                 L444 349 L424 343
                 L444 337 Z"
              fill="#fff8d9"
            />

            <path
              d="M493 342 L497 354 L509 358
                 L497 362 L493 374
                 L489 362 L477 358
                 L489 354 Z"
              fill="#d7b16f"
            />

            <circle cx="413" cy="352" r="4" fill="#d7b16f" />
            <circle cx="482" cy="310" r="4" fill="#fff8d9" />
          </motion.g>
        </svg>
      </div>

      <motion.p
        className="ring-scene-footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5 }}
      >
        A MOMENT TO CHERISH FOREVER ♡
      </motion.p>

      <motion.button
        className="ring-continue"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 4.8 }}
        onClick={() => onComplete?.()}
      >
        Continue to invitation <span>♡</span>
      </motion.button>

    </section>
  );
}

export default RingExchange;
