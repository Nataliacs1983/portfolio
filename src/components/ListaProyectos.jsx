import { useState } from "react";
import Proyecto from "./Proyecto";
import styles from "./ListaProyectos.module.css";

export default function ListaProyectos({ proyectos }) {
  const [filtro, setFiltro] = useState("Todos");

  // Obtener todas las tecnologías únicas
  const todasTecnologias = [
    "Todos",
    ...new Set(proyectos.flatMap((p) => p.tecnologias)),
  ];

  const proyectosFiltrados =
    filtro === "Todos"
      ? proyectos
      : proyectos.filter((p) => p.tecnologias.includes(filtro));

  return (
    <section className={styles.section} id="proyectos">
      <div className="container">
        <div className="section-header">
          <span className="tag-deco">✦ Mi trabajo</span>
          <h2 className="section-title">Proyectos</h2>
          <p className="section-subtitle">
            Cada proyecto es una historia de aprendizaje y desafío superado
          </p>
        </div>

        {/* Filtros */}
        <div className={styles.filtros}>
          {todasTecnologias.map((tec) => (
            <button
              key={tec}
              className={`${styles.filtroBtn} ${filtro === tec ? styles.activo : ""}`}
              onClick={() => setFiltro(tec)}
            >
              {tec}
            </button>
          ))}
        </div>

        {/* Grid de proyectos */}
        <div className={styles.grid}>
          {proyectosFiltrados.map((proyecto) => (
            <Proyecto key={proyecto.id} {...proyecto} />
          ))}
        </div>

        {/* Mensaje si no hay resultados */}
        {proyectosFiltrados.length === 0 && (
          <div className={styles.empty}>
            <span>🔍</span>
            <p>No hay proyectos con esa tecnología todavía.</p>
          </div>
        )}

        {/* Nota: más proyectos en camino */}
        <div className={styles.masProyectos}>
          <div className={styles.masCard}>
            <span className={styles.masIcono}>🚀</span>
            <div>
              <strong>Más proyectos en camino</strong>
              <p>Seguí explorando y volvé pronto para ver novedades</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
