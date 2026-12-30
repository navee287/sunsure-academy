// This file builds the page from content.js. You normally do NOT need to edit it.
import { useState, useEffect, useRef } from "react";
import { content as C } from "./content.js";
import { photoUrl, assetUrl } from "./photoUrl.js";

// Shows a photo. If the photo file is missing, it shows a box that tells you which file to add.
function Photo({ file, alt, className }) {
  const [missing, setMissing] = useState(false);
  if (missing) return <div className={(className || "") + " ph"} role="img" aria-label={alt}><span>Add photo:<br />{file}</span></div>;
  return <img className={className} src={photoUrl(file)} alt={alt} loading="lazy" onError={() => setMissing(true)} />;
}

// A number that counts up when you scroll to it.
function Counter({ to, label }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      let i = 0; const t = setInterval(() => { i++; setN(Math.round((to * i) / 30)); if (i >= 30) clearInterval(t); }, 35);
    });
    io.observe(ref.current); return () => io.disconnect();
  }, [to]);
  return <div ref={ref} className="count"><b>{n}</b><span>{label}</span></div>;
}

// The Apply page: opens when the address ends with #apply-form
function ApplyPage({ C }) {
  const P = C.applyPage;
  return (
    <main id="top" className="applypage">
      <div className="wrap">
        <a className="back" href="#top">{P.back}</a>
        <p className="eyebrow">{P.small}</p>
        <h2 className="pt">{P.title}</h2>
        <p className="pintro">{P.intro}</p>
        <div className="apply-in">
          <div>
            <ol className="stepslist">{P.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            <div className="dl-box">
              <b>{P.downloadTitle}</b>
              <a className="btn" href={assetUrl("forms/" + P.formPdf)} download>⬇ {P.downloadButton}</a>
              <p>{P.afterText} <a href={"mailto:" + P.email + "?subject=" + encodeURIComponent(P.emailSubject)}>{P.email}</a></p>
              <small>{P.contact}</small>
            </div>
          </div>
          <a className="formprev" href={assetUrl("forms/" + P.formImage)} target="_blank" rel="noreferrer">
            <img src={assetUrl("forms/" + P.formImage)} alt="Sunsure registration form" />
          </a>
        </div>
      </div>
    </main>
  );
}

const tints = ["#ffe3d3", "#dcefd9", "#fff0c2", "#dbeaf8", "#f3dcf0", "#ececec"]; // card colours

export default function App() {
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState(null);
  const [tab, setTab] = useState(0);
  // which page to show: home page, or the apply page (address ends with #apply-form)
  const isApply = () => window.location.hash === "#apply-form";
  const [page, setPage] = useState(isApply() ? "apply" : "home");
  useEffect(() => {
    const f = () => setPage(isApply() ? "apply" : "home");
    window.addEventListener("hashchange", f); return () => window.removeEventListener("hashchange", f);
  }, []);
  useEffect(() => {
    if (page === "apply") window.scrollTo(0, 0);
    else if (window.location.hash) { const el = document.querySelector(window.location.hash); if (el) el.scrollIntoView(); }
  }, [page]);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setModal(null);
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);
  const L2 = C.level2;

  return (
    <>
      {/* ===== MENU BAR ===== */}
      <header className="nav">
        <a className="logo" href="#top" aria-label={C.siteName}><img src={assetUrl(C.logo)} alt={C.siteName} /></a>
        <button className="burger" aria-expanded={menu} aria-label="Menu" onClick={() => setMenu(!menu)}>{menu ? "✕" : "☰"}</button>
        <nav className={menu ? "open" : ""} onClick={() => setMenu(false)}>
          {C.menu.map(([t, h]) => <a key={t} href={h}>{t}</a>)}
          <a className="apply" href="#apply-form">{C.applyButton}</a>
        </nav>
      </header>

      {page === "apply" ? <ApplyPage C={C} /> : (
      <main id="top">
        {/* ===== TOP BANNER: big photo with dark shadow on the left and the main headline ===== */}
        <section className="hero2">
          <Photo className="hbg" file={C.hero.photo} alt="Students in class" />
          <div className="shade" />
          <div className="hero-c">
            <span className="pill">{C.hero.small}</span>
            <h1>{C.hero.headline}</h1>
            <p>{C.hero.text}</p>
            <div className="row"><a className="btn" href="#classes">{C.hero.button1}</a><a className="btn alt" href="#about">{C.hero.button2}</a></div>
          </div>
        </section>

        {/* ===== THREE SMALL BOXES ===== */}
        <section className="quick">
          {C.quick.map(([i, t, d, h]) => <a key={t} href={h}><span>{i}</span><div><b>{t}</b><small>{d}</small></div></a>)}
        </section>

        {/* ===== ABOUT AND MOTTO ===== */}
        <section id="about" className="about wrap">
          <Photo className="aboutimg" file={C.about.photo} alt="About Sunsure" />
          <div>
            <p className="eyebrow">{C.about.small}</p>
            <h2>{C.about.title}</h2>
            <blockquote>{C.about.motto}</blockquote>
            <p>{C.about.text}</p>
          </div>
        </section>

        {/* ===== CLASS CARDS ===== */}
        <section id="classes" className="soft">
          <div className="wrap">
            <p className="eyebrow center">{C.classesSection.small}</p>
            <h2 className="center">{C.classesSection.title}</h2>
            <div className="cards">
              {C.classes.map((c, i) => (
                <article key={c.label} className="cls" style={{ background: tints[i % tints.length] }}>
                  <div className="ci"><Photo file={c.photo} alt={c.label} />{c.closed && <em>{c.closedText}</em>}</div>
                  <h3>{c.label}</h3><p>{c.points[0]}</p>
                  <button onClick={() => setModal(c)}>{C.classesSection.readMore}</button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== COUNTING NUMBERS ===== */}
        <section className="counters">{C.counters.map(([n, l]) => <Counter key={l} to={n} label={l} />)}</section>

        {/* ===== VIDEO ===== */}
        <section id="video" className="wrap">
          <p className="eyebrow center">{C.video.small}</p>
          <h2 className="center">{C.video.title}</h2>
          <div className="vbox">
            <video controls playsInline preload="metadata" poster={assetUrl("video/" + C.video.poster)}>
              <source src={assetUrl("video/" + C.video.file)} type="video/mp4" />
              Your browser does not support video.
            </video>
          </div>
        </section>

        {/* ===== LEVEL 2 (AFTER CLASS 12) ===== */}
        <section id="level2" className="wrap">
          <p className="eyebrow center">{L2.small}</p>
          <h2 className="center">{L2.title}</h2>
          <p className="center lead">{L2.rule}</p>
          <div className="tabs">{L2.tabNames.map((t, i) => <button key={t} aria-selected={tab === i} onClick={() => setTab(i)}>{t}</button>)}</div>
          <div className="tabbody">
            {tab === 0 && <ul>{L2.guidance.map((g) => <li key={g}>{g}</li>)}</ul>}
            {tab === 1 && <div className="sg">{L2.subjects.map(([t, d], i) => <div key={t} style={{ background: tints[i % tints.length] }}><b>{t}</b><span>{d}</span></div>)}</div>}
            {tab === 2 && <ul className="two">{L2.activities.map((g) => <li key={g}>{g}</li>)}</ul>}
          </div>
        </section>

        {/* ===== GALLERY ===== */}
        <section id="gallery" className="soft">
          <div className="wrap">
            <h2 className="center">{C.gallery.title}</h2>
            <div className="gal">{C.gallery.items.map((g) => <figure key={g.photo}><Photo file={g.photo} alt={g.caption} /><figcaption>{g.caption}</figcaption></figure>)}</div>
          </div>
        </section>

        {/* ===== APPLY BOX ===== */}
        <section id="apply" className="apply-band">
          <h2>{C.apply.title}</h2><p>{C.apply.text}</p>
          <a className="btn" href="#apply-form">{C.apply.button}</a>
        </section>
      </main>
      )}

      <footer>© {new Date().getFullYear()} {C.footer}</footer>

      {/* ===== POP-UP WITH CLASS DETAILS ===== */}
      {modal && (
        <div className="overlay" onClick={() => setModal(null)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button className="x" aria-label="Close" onClick={() => setModal(null)}>✕</button>
            <h3>{modal.label}</h3>{modal.closed && <span className="closedtag">{modal.closedText}</span>}
            <ul>{modal.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </div>
      )}
    </>
  );
}
