import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const floatingHearts = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37 + 8) % 100}%`, delay: `${(i % 7) * -1.7}s`,
  duration: `${13 + (i % 6) * 2}s`, size: `${10 + (i % 4) * 5}px`,
}));

function App() {
  const [page, setPage] = useState(() => window.location.pathname.replace(/\/$/, "") === "/note" ? "note" : "home");
  const [opened, setOpened] = useState(false);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    const handlePopState = () => setPage(window.location.pathname.replace(/\/$/, "") === "/note" ? "note" : "home");
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (nextPage) => {
    const path = nextPage === "note" ? "/note" : "/";
    if (window.location.pathname !== path) window.history.pushState({}, "", path);
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="stars" aria-hidden="true" />
      <div className="floating-hearts" aria-hidden="true">{floatingHearts.map((heart, i) => <span key={i} style={heart}>♡</span>)}</div>
      <nav className="topbar">
        <a className="brand" href="/" onClick={(e) => { e.preventDefault(); navigate("home"); }} aria-label="For Dimpii home"><span className="brand-mark">♡</span><span>just for you</span></a>
        <span className="top-note">{page === "note" ? "something from my heart" : "a little note from me"}</span>
      </nav>

      {page === "home" ? (
        <section className="hero" id="home">
          <div className="eyebrow"><span /> MADE WITH A LITTLE EXTRA LOVE <span /></div>
          <p className="pretitle">For my cute wifey</p>
          <h1>Hey, <em>Dimpii</em><span className="pink-dot">.</span></h1>
          <p className="hero-copy">I made a tiny corner of the internet just for you.<br className="desktop-break" />Because you deserve more than a rushed text.</p>
          <div className={`letter-wrap ${opened ? "is-open" : ""}`}>
            <div className="letter-glow" /><div className="envelope" aria-hidden="true">
              <div className="envelope-back" /><div className="letter"><span className="letter-heart">♡</span><span className="letter-label">a note for you</span><span className="letter-script">Dear Dimpii,</span><span className="letter-lines">with love, always</span></div>
              <div className="envelope-front" /><div className="envelope-flap" /><div className="seal">♡</div>
            </div>
          </div>
          {!opened ? <button className="primary-button" onClick={() => setOpened(true)}>Open your little letter <span>♡</span></button> : <a className="primary-button" href="/note" onClick={(e) => { e.preventDefault(); navigate("note"); }}>Read my little note <span>→</span></a>}
          <p className="scroll-hint">TAKE YOUR TIME · NO RUSH</p>
        </section>
      ) : (
        <>
          <section className="note-page-intro">
            <p className="section-kicker">A SMALL THING I WANT YOU TO KNOW</p>
            <h1>A note from <em>my heart.</em></h1>
            <p>Take your time, Dimpii. These words are just for you. ♡</p>
            <button className="back-link" onClick={() => navigate("home")}>← Back to the beginning</button>
          </section>
          <section className="note-section note-page-section">
            <div className="note-card">
              <div className="card-corner">✳</div><div className="card-heart">♡</div>
              <h2>I'm sorry, <em>Dimpii.</em></h2>
              <p className="note-lead">Three days without calling you. I know.</p>
              <div className="note-divider"><span>✦</span></div>
              <p>I should have called. I can understand why that hurt and why it might have made you feel like you weren't on my mind. I'm genuinely sorry for making you feel that way.</p>
              <p>I don't want to make excuses or expect one message to fix everything. You matter to me, and I want my actions to show that more consistently—not just my words.</p>
              <p>I miss hearing your voice, your little updates, and simply being part of your day. Whenever you're ready, I'd really like to listen and talk properly.</p>
              <p className="signoff">With all my love, <span>♡</span></p>
            </div>
          </section>
          <section className="promise-section">
            <div className="promise-icon">✧</div><p className="section-kicker">NOT A GRAND PROMISE. A REAL ONE.</p>
            <h2>More calls.<br /><em>More little moments.</em></h2>
            <p className="promise-copy">I'll try to be more thoughtful about staying in touch. You shouldn't have to wonder whether I want to talk to you.</p>
            <div className="tiny-orbit"><span>♡</span></div>
          </section>
          <section className="final-section"><div className="final-card">
            <div className="final-sparkle">✧</div><p className="section-kicker">WHENEVER YOU FEEL READY</p>
            <h2>Can we talk,<br /><em>Dimpii?</em></h2><p>I'd love to hear your voice. No pressure—on your time. ♡</p>
            {!answered ? <button className="final-button" onClick={() => setAnswered(true)}>I'd like that <span>♡</span></button> : <div className="answer-message"><span>♡</span>That would make me really happy. I'll be here.</div>}
            <div className="final-footnote">P.S. You are very, very loved.</div>
          </div></section>
        </>
      )}
      <footer><span>made with love, just for Dimpii</span><span className="footer-heart">♡</span><span>one little page · lots of love</span></footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
