import { useState } from "react";
import styles from "./SobreMi.module.css";

export default function SobreMi({ sobreMi, tecnologias }) {
  const [activeCard, setActiveCard] = useState(0);

  return (
    <section className={styles.section} id="sobre-mi">
      <div className="container">
        <div className="section-header">
          <span className="tag-deco">✦ Conoceme</span>
          <h2 className="section-title">Sobre mí</h2>
          <p className="section-subtitle">
            Una historia entre balances, código y pasión por aprender
          </p>
        </div>

        <div className={styles.grid}>
          {sobreMi.map((item, i) => (
            <div
              key={i}
              className={`${styles.card} ${activeCard === i ? styles.active : ""}`}
              onClick={() => setActiveCard(i)}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={styles.iconWrap}>
                <span className={styles.icon}>{item.icono}</span>
              </div>
              <h3 className={styles.cardTitle}>{item.titulo}</h3>
              <p className={styles.cardText}>{item.texto}</p>
            </div>
          ))}
        </div>

        {/* Formación académica */}
        <div className={styles.formacion}>
          <h3 className={styles.subTitle}>Formación académica</h3>
          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} style={{ background: "#f4c6cb" }} />
              <div className={styles.timelineContent}>
                <span className={styles.timelineYear}>2019</span>
                <strong>Técnica Universitaria en Contabilidad</strong>
                <p>Universidad Nacional de Villa María · UNVM</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} style={{ background: "#c8dff0" }} />
              <div className={styles.timelineContent}>
                <span className={styles.timelineYear}>En curso</span>
                <strong>Contadora Pública</strong>
                <p>UNVM · Faltan 2 materias para recibirme 🎯</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} style={{ background: "#c8e6d5" }} />
              <div className={styles.timelineContent}>
                <span className={styles.timelineYear}>3° año</span>
                <strong>Analista en Sistemas</strong>
                <p>Instituto Leibnitz · Formación tecnológica</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
