import { useState, useEffect } from "react";
import styles from "./Hero.module.css";

export default function Hero({ nombre, profesion, tagline, whatsapp, email }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const palabras = ["Contadora", "Analista", "Creativa", "Detallista", "Apasionada"];
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIdx((i) => (i + 1) % palabras.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero} id="hero">
      {/* Fondo decorativo */}
      <div className={styles.blobA} />
      <div className={styles.blobB} />
      <div className={styles.blobC} />

      <div className={`${styles.content} ${visible ? styles.visible : ""}`}>
        {/* Columna texto */}
        <div className={styles.text}>
          <span className="tag-deco">✦ Portfolio Profesional</span>

          <h1 className={styles.nombre}>
            {nombre.split(" ").slice(0, 1).join(" ")} <br />
            <em className={styles.apellido}>
              {nombre.split(" ").slice(1).join(" ")}
            </em>
          </h1>

          <div className={styles.rolRow}>
            <span className={styles.rolStatic}>Soy </span>
            <span className={styles.rolDynamic} key={wordIdx}>
              {palabras[wordIdx]}
            </span>
          </div>

          <p className={styles.tagline}>{tagline}</p>

          <div className={styles.btns}>
            <a href="#proyectos" className="btn-primary">
              Ver proyectos →
            </a>
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              💬 WhatsApp
            </a>
          </div>

          {/* Chips de badges */}
          <div className={styles.badges}>
            <span className={styles.badge} style={{ background: "#fdf0f1" }}>🎓 UNVM · Contabilidad</span>
            <span className={styles.badge} style={{ background: "#fdf6ee" }}>💻 Analista en Sistemas</span>
            <span className={styles.badge} style={{ background: "#f0f9f3" }}>📊 Liquidación de Sueldos</span>
          </div>
        </div>

        {/* Columna foto — REEMPLAZAR src con tu foto real */}
        <div className={styles.photoWrapper}>
          <div className={styles.photoFrame}>
            <div className={styles.photoInner}>
              {/* 👇 Reemplazá este bloque con: <img src="/tu-foto.jpg" alt="Natalia Sigifredo" /> */}
              <div className={styles.photoPlaceholder}>
                <span className={styles.photoInitials}>NS</span>
                <p className={styles.photoHint}>Reemplazá con tu foto ✨</p>
              </div>
            </div>

            {/* Decoraciones flotantes */}
            <div className={`${styles.floatChip} ${styles.chip1}`}>🎓 UNVM 2019</div>
            <div className={`${styles.floatChip} ${styles.chip2}`}>⚛️ React Dev</div>
            <div className={`${styles.floatChip} ${styles.chip3}`}>📈 Finanzas & Tech</div>
            <div className={styles.orbA} />
            <div className={styles.orbB} />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollHint}>
        <span>scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
