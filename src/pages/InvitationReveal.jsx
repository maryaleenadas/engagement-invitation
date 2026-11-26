
import { useState } from "react";
import { CalendarDays, Clock3, MapPin, Navigation } from "lucide-react";
import { motion } from "framer-motion";
import { Mail,MessageCircle} from "lucide-react";
import "./InvitationReveal.css";

const coupleNames = "AKHIL AND ANITHA";

const photos = [
  {
    src: "/images/couple/couple1.jpeg",
    alt: "A favourite moment together"
  },
  {
    src: "/images/couple/couple2.jpeg",
    alt: "A special memory"
  },
  {
    src: "/images/couple/couple3.jpeg",
    alt: "A beautiful moment together"
  }
];



   const invitationContent = {
  en: {
    eyebrow: "TOGETHER WITH THEIR FAMILIES",
    title: "A Beautiful Beginning",
    namesLabel: "CELEBRATING THE ENGAGEMENT OF",
    message:
      "With joyful hearts, we invite you to celebrate this beautiful beginning and share in our happiness.",
    dateLabel: "DATE",
    date: "29 November 2026",
    timeLabel: "TIME",
    time: "12:30 PM",
    venueLabel: "VENUE",
    venue: "Little Flower Church",
    address:
      "Ayiramthy, near Arthunkal, Alappuzha, Kerala",
    directions: "Get Directions",
    galleryTitle: "Our Little Moments",
    gallerySubtitle:
      "A few memories that make this journey special",
    closing:
      "Your presence and blessings will make our day even more special.",
    footer: "WITH LOVE, THEIR FAMILIES ♡",
    photoLabel: "MEMORY",
    thankYouTitle: "With Love & Gratitude",
    thankYouMessage:"Our hearts are filled with happiness as we begin this beautiful new chapter. Thank you for your love, blessings and good wishes. Your presence will make our celebration even more special.",
    thankYouClosing: "With love, the families ♡",
    creatorLabel: "A little creation by",
    contactLabel: "Let's connect",
  },

  ml: {
    eyebrow: "കുടുംബാംഗങ്ങളോടൊപ്പം",
    title: "ഒരു മനോഹരമായ തുടക്കം",
    namesLabel: "മനസമ്മതം",
    message:
      "ഞങ്ങളുടെ മനസമ്മത ചടങ്ങിലേക്ക് ഏവരെയും ഹൃദയപൂർവ്വം ക്ഷണിക്കുന്നു.",
    dateLabel: "തീയതി",
    date: "2026 നവംബർ 29",
    timeLabel: "സമയം",
    time: "ഉച്ചയ്ക്ക് 12:30",
    venueLabel: "വേദി",
    venue: "ലിറ്റിൽ ഫ്ലവർ ചർച്ച്",
    address:
      "അയിരംതൈ, അർത്തുങ്കലിന് സമീപം, ആലപ്പുഴ, കേരളം",
    directions: "വഴികണ്ടെത്തുക",
    galleryTitle: "ഞങ്ങളുടെ മനോഹര നിമിഷങ്ങൾ",
    gallerySubtitle:
      "ഈ യാത്രയെ മനോഹരമാക്കുന്ന ചില ഓർമ്മകൾ",
    closing:
      "നിങ്ങളുടെ സാന്നിധ്യവും അനുഗ്രഹങ്ങളും ഞങ്ങളുടെ സന്തോഷം ഇരട്ടിയാക്കും.",
    footer: "സ്നേഹത്തോടെ, കുടുംബാംഗങ്ങൾ ♡",
    photoLabel: "ഓർമ്മ" ,
    thankYouTitle: "സ്നേഹത്തോടെ, നന്ദിയോടെ",
    thankYouMessage:"ഞങ്ങളുടെ ജീവിതത്തിലെ ഈ മനോഹരമായ പുതിയ തുടക്കത്തിൽ നിങ്ങളുടെ സ്നേഹവും പ്രാർത്ഥനകളും അനുഗ്രഹങ്ങളും ഞങ്ങൾക്ക് വലിയ സന്തോഷമാണ്. ഈ സന്തോഷവേളയിൽ നിങ്ങളെയും പ്രതീക്ഷിക്കുന്നു.",
    thankYouClosing: "സ്നേഹത്തോടെ, കുടുംബാംഗങ്ങൾ ♡",
    creatorLabel: "വെബ്സൈറ്റ് ഒരുക്കിയത്",
    contactLabel: "ബന്ധപ്പെടാം",
  }
};

const mapUrl =
  "https://www.google.com/maps/dir/?api=1&destination=Little%20Flower%20Church%2C%20Ayiramthy%2C%20near%20Arthunkal%2C%20Alappuzha%2C%20Kerala%2C%20India";

function PhotoFrame({ photo, index, label }) {
  const [imageAvailable, setImageAvailable] = useState(true);

  return (
    <div className="memory-photo">
      {imageAvailable ? (
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          onError={() => setImageAvailable(false)}
        />
      ) : (
        <div className="photo-placeholder">
          <span>♡</span>
          <p>Add couple photo {index + 1}</p>
        </div>
      )}

      <span className="photo-caption">
        {label} 0{index + 1}
      </span>
    </div>
  );
}

const creatorName = "Mary Aleena Das";

const creatorLinks = {
  instagram: "https://instagram.com/tales_by_ann_ah",
  whatsapp: "https://wa.me/919847884940",
  email: "mailto:YOUR_EMAIL@annamariacoder@gmail.com"
};

function InvitationReveal() {
  const [language, setLanguage] = useState("en");

  const text = invitationContent[language];
  const isMalayalam = language === "ml";

  return (
    <section
      className={`invitation-reveal ${
        isMalayalam ? "is-malayalam" : ""
      }`}
    >
      <main className="invitation-content">

        {/* LANGUAGE SWITCH */}

        <div className="language-switch">
          <button
            className={!isMalayalam ? "active" : ""}
            onClick={() => setLanguage("en")}
            aria-pressed={!isMalayalam}
          >
            English
          </button>

          <button
            className={isMalayalam ? "active" : ""}
            onClick={() => setLanguage("ml")}
            aria-pressed={isMalayalam}
          >
            മലയാളം
          </button>
        </div>

        {/* MAIN INVITATION CARD */}

        <article className="invitation-card">

          <span className="card-flower flower-top-left">✿</span>
          <span className="card-flower flower-top-right">✿</span>

          <p className="invitation-eyebrow">
            {text.eyebrow}
          </p>

          <div className="invitation-heart">♡</div>

          <p className="names-label">
            {text.namesLabel}
          </p>

          <h2 className="couple-names">
            {coupleNames}
          </h2>

          <h1>{text.title}</h1>

          <p className="invitation-message">
            {text.message}
          </p>

          <div className="invitation-divider">
            <span></span>
            ❀
            <span></span>
          </div>

          {/* EVENT DETAILS */}

          <div className="invitation-details">

            <div className="invitation-detail">
              <CalendarDays />

              <div>
                <small>{text.dateLabel}</small>
                <p>{text.date}</p>
              </div>
            </div>

            <div className="invitation-detail">
              <Clock3 />

              <div>
                <small>{text.timeLabel}</small>
                <p>{text.time}</p>
              </div>
            </div>

            <div className="invitation-detail">
              <MapPin />

              <div>
                <small>{text.venueLabel}</small>
                <p>{text.venue}</p>
                <span>{text.address}</span>
              </div>
            </div>

          </div>

          {/* GOOGLE MAPS */}

          <a
            className="directions-button"
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Navigation size={16} />
            {text.directions}
          </a>

          <p className="invitation-closing">
            {text.closing}
          </p>

          <p className="invitation-footer">
            {text.footer}
          </p>

          <span className="card-flower flower-bottom-left">✿</span>
          <span className="card-flower flower-bottom-right">✿</span>

        </article>

        {/* PHOTO GALLERY */}

        <section className="couple-gallery">

          <p className="gallery-eyebrow">
            A LITTLE COLLECTION OF LOVE
          </p>

          <h2>{text.galleryTitle}</h2>

          <p className="gallery-subtitle">
            {text.gallerySubtitle}
          </p>

          <div className="gallery-grid">
            {photos.map((photo, index) => (
              <PhotoFrame
                key={photo.src}
                photo={photo}
                index={index}
                label={text.photoLabel}
              />
            ))}
          </div>

          <div className="gallery-ending">
            ♡
          </div>

        </section>


{/* FAMILY THANK YOU & CLOSING */}

<motion.section
  className="closing-section"
  initial={{ opacity: 0, y: 45 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.25 }}
  transition={{ duration: 1.1, ease: "easeOut" }}
>
  <div className="closing-flower closing-flower-left">❀</div>
  <div className="closing-flower closing-flower-right">✿</div>

  <motion.div
    className="closing-heart"
    animate={{
      scale: [1, 1.12, 1],
      opacity: [0.8, 1, 0.8]
    }}
    transition={{
      duration: 2.5,
      repeat: Infinity,
      ease: "easeInOut"
    }}
  >
    ♡
  </motion.div>

  <p className="closing-eyebrow">
    A NOTE FROM OUR FAMILIES
  </p>

  <h2>{text.thankYouTitle}</h2>

  <div className="closing-divider">
    <span></span>
    ❀
    <span></span>
  </div>

  <p className="closing-message">
    {text.thankYouMessage}
  </p>

  <p className="closing-family">
    {text.thankYouClosing}
  </p>

  <motion.div
    className="closing-petals"
    aria-hidden="true"
  >
    <span>✿</span>
    <span>♡</span>
    <span>✧</span>
    <span>❀</span>
  </motion.div>
</motion.section>

{/* CREATOR FOOTER */}

<footer className="creator-footer">

  <div className="footer-line">
    <span></span>
    <span>♡</span>
    <span></span>
  </div>

  <p>{text.creatorLabel}</p>

  <h3>{creatorName}</h3>

  <p className="footer-contact-label">
    {text.contactLabel}
  </p>

  <div className="footer-socials">

    <a
  href={creatorLinks.instagram}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Instagram"
  title="Instagram"
>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
    </a>

    <a
      href={creatorLinks.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      title="WhatsApp"
    >
      <MessageCircle />
    </a>

    <a
      href={creatorLinks.email}
      aria-label="Email"
      title="Email"
    >
      <Mail />
    </a>

  </div>

  <p className="footer-bottom">
    Designed with love ♡
  </p>

</footer>


      </main>

      {/* PINK REVEAL WIPE */}

      <div className="invitation-wipe"></div>

    </section>
  );
}

export default InvitationReveal;