import { useState } from "react";
import styles from "./Proyecto.module.css";

export default function Proyecto({ titulo, descripcion, descripcionLarga, tecnologias, link, repo, color, emoji, categoria }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className={styles.card} style={{ "--card-color": color }}>
      {/* Header colorido */}
      <div className={styles.cardTop}>
        <span className={styles.emoji}>{emoji}</span>
        <span className={styles.categoria}>{categoria}</span>
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.titulo}>{titulo}</h3>
        <p className={styles.desc}>
          {expanded ? descripcionLarga : descripcion}
        </p>

        {/* Chips de tecnologías */}
        <div className={styles.chips}>
          {tecnologias.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </div>

      {/* Botones */}
      <div className={styles.actions}>
        <button
          className={styles.expandBtn}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Menos ↑" : "Más info ↓"}
        </button>
        <div className={styles.links}>
          {repo && repo !== "#" && (
            <a href={repo} target="_blank" rel="noreferrer" className={styles.linkBtn}>
              GitHub
            </a>
          )}
          {link && link !== "#" && (
            <a href={link} target="_blank" rel="noreferrer" className="btn-primary" style={{ fontSize: "0.82rem", padding: "9px 18px" }}>
              Ver proyecto →
            </a>
          )}
          {link === "#" && (
            <span className={styles.wip}>🚧 En desarrollo</span>
          )}
        </div>
      </div>
    </article>
  );
}
