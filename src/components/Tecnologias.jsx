import styles from "./Tecnologias.module.css";

export default function Tecnologias({ tecnologias }) {
  const colores = [
    "#fdf0f1", "#fdf6ee", "#f0f9f3", "#eef4fb", "#f5f1fb",
    "#fdf0f1", "#fdf6ee", "#f0f9f3",
  ];
  const bordes = ["#f4c6cb", "#f9dbc8", "#c8e6d5", "#c8dff0", "#ddd0ef",
    "#f4c6cb", "#f9dbc8", "#c8e6d5"];

  return (
    <section className={styles.section} id="tecnologias">
      <div className="container">
        <div className="section-header">
          <span className="tag-deco">✦ Herramientas</span>
          <h2 className="section-title">Skills & Tecnologías</h2>
          <p className="section-subtitle">
            Lo que tengo bajo el brazo para construir soluciones
          </p>
        </div>

        <div className={styles.grid}>
          {tecnologias.map((tec, i) => (
            <div
              key={tec.nombre}
              className={styles.card}
              style={{
                background: colores[i % colores.length],
                borderColor: bordes[i % bordes.length],
                animationDelay: `${i * 0.07}s`,
              }}
            >
              <span className={styles.icono}>{tec.icono}</span>
              <span className={styles.nombre}>{tec.nombre}</span>
              <div className={styles.barWrap}>
                <div
                  className={styles.bar}
                  style={{
                    width: `${tec.nivel}%`,
                    background: bordes[i % bordes.length],
                  }}
                />
              </div>
              <span className={styles.nivel}>{tec.nivel}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
