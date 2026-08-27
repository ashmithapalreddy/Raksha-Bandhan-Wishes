import { useEffect, useState } from "react";

import "./App.css";

function App() {
  const [started, setStarted] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [nicknameIndex, setNicknameIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const nicknames = [
    "Kukka 🐶",
    "Nakka 🦊",
    "Barre 🐃",
    "Pandhi 🐷",
    "Gadidha 🫏",
  ];

  useEffect(() => {
    if (started) return;

    const currentNickname = nicknames[nicknameIndex];

    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayedText.length < currentNickname.length) {
        timeout = setTimeout(() => {
          setDisplayedText(
            currentNickname.slice(0, displayedText.length + 1)
          );
        }, 120);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 1200);
      }
    } else {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(
            currentNickname.slice(0, displayedText.length - 1)
          );
        }, 70);
      } else {
        setIsDeleting(false);
        setNicknameIndex(
          (prev) => (prev + 1) % nicknames.length
        );
      }
    }

    return () => clearTimeout(timeout);
  }, [
    displayedText,
    nicknameIndex,
    isDeleting,
    started,
  ]);

  if (!started) {
    return (
      <main className="intro">
        <div className="gold-glow glow-one" />
        <div className="gold-glow glow-two" />

        <div className="intro-border" />

        <div className="intro-content">
          <p className="intro-small">A VERY SPECIAL MESSAGE FOR</p>

          <h1>Avinash Reddy Palreddy</h1>

          <div className="gold-line" />

          <p className="intro-text">
            But let's be honest...
            <br />
            <span>that's not what I usually call you.</span>
          </p>

          {/* TYPEWRITER NICKNAME */}
          <div className="nickname-preview">
            <span className="nickname-preview-item typewriter-name">
              {displayedText}
              <span className="typing-cursor">|</span>
            </span>
          </div>

          <p className="warning-text">
            You have officially been warned.
            <br />
            This website contains excessive sibling roasting and a little
            emotional damage.
          </p>

          <button
            className="main-button"
            onClick={() => setStarted(true)}
          >
            ENTER IF YOU DARE <span>→</span>
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="website">

      {/* ================= HERO ================= */}

      <section className="hero-section">
        <div className="section-decoration decoration-left">✦</div>

        <div className="section-decoration decoration-right">✦</div>

        <p className="section-tag">
          FOR MY DEAREST BROTHER
        </p>

        <h1 className="hero-title">
          Happy
          <br />
          <span>Raksha Bandhan</span>
        </h1>

        <p className="hero-subtitle">
          To the one and only...
          <br />
          <strong>Avinash Reddy Palreddy</strong>
        </p>

        {/* ================= RAKHI VIDEO ================= */}

        <div className="rakhi-stage">
          <div className="rakhi-scene">
            <video
              src="/rakhianimation.mp4"
              className="rakhi-story-image"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>

          <div className="rakhi-glow glow-a">✦</div>
          <div className="rakhi-glow glow-b">✦</div>
          <div className="rakhi-glow glow-c">✦</div>
        </div>

        <p className="rakhi-message">
          A small thread...
          <br />
          <span>
            and a lifetime of sibling chaos. ❤️
          </span>
        </p>

        <p className="scroll-down">
          SCROLL TO CONTINUE ↓
        </p>
      </section>

      {/* ================= ROAST ================= */}

      <section className="roast-section">
        <p className="section-tag">
          A SMALL INTRODUCTION
        </p>

        <h2>
          Maybe people call you
          <br />
          <span>Avinash!</span>
        </h2>

        <p className="roast-text">
          But I have spent years carefully collecting much better
          names for you.
        </p>

        <div className="roast-grid">
          {nicknames.map((name, index) => (
            <div className="roast-card" key={name}>
              <span>0{index + 1}</span>

              <h3>{name}</h3>
            </div>
          ))}
        </div>

        <p className="final-roast">
          Honestly, it's impressive that you answer to all of them.
        </p>
      </section>

      {/* ================= MEMORIES ================= */}

      <section className="memories-section">
        <p className="section-tag">
          THE EVIDENCE
        </p>

        <h2>
          Unfortunately...
          <br />

          <span>
            we've known each other since the day I was born.
          </span>
        </h2>

        <p className="memories-intro">
          A few pieces of photographic evidence from our childhood.
        </p>

        <div className="photo-gallery">

          <div className="photo-card rotate-left">
            <div className="photo-placeholder">
              <img src="/photo01.jpeg" />
            </div>

            <p>
              Evidence that I had to tolerate you from childhood😭.
            </p>
          </div>

          <div className="photo-card rotate-right">
            <div className="photo-placeholder">
              <img src="/photo02.jpeg" />
            </div>

            <p>
              Two innocent children. Right side one became a Gadidha.
            </p>
          </div>

          <div className="photo-card rotate-left-small">
            <div className="photo-placeholder">
              <img src="/photo03.jpeg" />
            </div>

            <p>
              No matter how much we fight, these memories will always be special. ❤️
            </p>
          </div>

          <div className="photo-card rotate-right-small">
            <div className="photo-placeholder">
              <img src="/photo04.jpeg" />
            </div>

            <p>
              Years of fighting, annoying each other, and somehow still being besties.
            </p>
          </div>

          <div className="photo-card rotate-left">
            <div className="photo-placeholder">
              <img src="/photo05.jpeg" />
            </div>

            <p>
              Still wondering why I put up with you.
            </p>
          </div>

          <div className="photo-card rotate-right">
            <div className="photo-placeholder">
              <img src="/photo06.jpeg" />
            </div>

            <p>
              Okay fine... this one is actually cute. ❤️
            </p>
          </div>
          <div className="photo-card rotate-left">
            <div className="photo-placeholder">
              <img src="/photo07.jpeg" />
            </div>

            <p>
              Back when life was simple.
            </p>
          </div>

          <div className="photo-card rotate-right">
            <div className="photo-placeholder">
              <img src="/photo08.jpeg" />
            </div>

            <p>
              This was the last time I tied you Rakhi.
            </p>
          </div>

          <div className="photo-card rotate-left-small">
            <div className="photo-placeholder">
              <img src="/photo09.jpeg" />
            </div>

            <p>
              Still wondering how I survived growing up with you.
            </p>
          </div>

        </div>
      </section>

      {/* ================= GROWING UP ================= */}

      <section className="growing-section">
        <div className="growing-content">

          <p>We fought.</p>

          <p>We annoyed each other.</p>

          <p>We have done many things.</p>

          <div className="gold-line" />

          <h2>
            But somewhere between
            <br />
            all those stupid fights...
          </h2>

          <h3>
            we grew up together. ❤️
          </h3>

        </div>
      </section>

      {/* ================= LETTER ================= */}

      <section className="letter-section">
        <p className="section-tag">
          THE PART WHERE I PRETEND TO BE NICE
        </p>

        <h2>A little message for you.</h2>

        <div className="envelope">
          <div className="letter">

            <p className="letter-title">
              Dear Pandi,
            </p>

            <p>
              I’m sending this Rakhi across the miles, mainly to remind you
              that you actually have a sister. A gentle reminder that my
              lifetime subscription to your attention seems to be glitching
              lately. Between your super-busy life and non-stop schedule,
              you’re missing out on all the drama and chaos in my life.
            </p>

            <p>
              We may fight, annoy each other and call each other
              ridiculous names, but jokes apart...
            </p>

            <p>
              I'm genuinely lucky to have you as my brother
              (in your dreams).
            </p>

            <p>
              From our stupid childhood memories to wherever life
              takes us next, you'll always be an important person in my
              life. And I hope I can be the same for you too.
            </p>

            <p>
              And yes, no matter how old you get, you will always
              remain my Adda Gadidha, Munla Pandi, Waste fellow in the universe,etc...
            </p>

            <p className="letter-ending">
              But most importantly...
              <br />

              <strong>my Annayya. ❤️</strong>
            </p>

            <p className="signature">
              — Your most favourite person in this universe 😌
              <br />
              Ashmitha Reddy Palreddy.
            </p>

          </div>
        </div>
      </section>

      {/* ================= FINAL ================= */}

      <section className="final-section">

        <p className="section-tag">
          ONE LAST THING...
        </p>

        <h2>
          Happy Raksha Bandhan,
          <br />
          <span>you annoying idiot. ❤️</span>
        </h2>

        <p>
          No matter how much we fight...
          <br />
          I'll always have your back.
        </p>

        <br />

        <h3>
          KuchuPuchu❤️
        </h3>

        <div className="bottom-decoration">
          ✦ ───── ✦ ───── ✦
        </div>

        <h6>Don't Forget to send me my gift.</h6>

      </section>

    </main>
  );
}

export default App;