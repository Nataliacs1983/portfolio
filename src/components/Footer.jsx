import styles from "./Footer.module.css";

export default function Footer({ email, whatsapp, linkedin, github, nombre }) {
  const anio = new Date().getFullYear();

  const sociales = [
    {
      nombre: "Email",
      icono: "✉️",
      href: `mailto:${email}`,
      label: email,
      color: "#f4c6cb",
    },
    {
      nombre: "WhatsApp",
      icono: "💬",
      href: `https://wa.me/${whatsapp}`,
      label: "+54 353 401-4852",
      color: "#c8e6d5",
    },
    {
      nombre: "LinkedIn",
      icono: "💼",
      href: linkedin,
      label: "Natalia Sigifredo",
      color: "#c8dff0",
    },
    {
      nombre: "GitHub",
      icono: "🐙",
      href: github,
      label: "nataliasigifredo",
      color: "#ddd0ef",
    },
  ];

  return (
    <footer className={styles.footer} id="contacto">
      <div className="container">
        {/* CTA */}
        <div className={styles.cta}>
          <span className="tag-deco">✦ Hablemos</span>
          <h2 className={styles.ctaTitle}>¿Trabajamos juntos?</h2>
          <p className={styles.ctaText}>
            Estoy disponible para nuevos proyectos, colaboraciones o simplemente
            una buena charla sobre tecnología y finanzas.
          </p>
          <a
            href={`mailto:${email}`}
            className="btn-primary"
            style={{ fontSize: "1rem", padding: "14px 36px" }}
          >
            Escribime ✉️
          </a>
        </div>

        {/* Contactos */}
        <div className={styles.contactos}>
          {sociales.map((s) => (
            <a
              key={s.nombre}
              href={s.href}
              target={s.nombre !== "Email" ? "_blank" : "_self"}
              rel="noreferrer"
              className={styles.contactCard}
              style={{ "--c": s.color }}
            >
              <span className={styles.contactIcono}>{s.icono}</span>
              <div>
                <span className={styles.contactNombre}>{s.nombre}</span>
                <span className={styles.contactLabel}>{s.label}</span>
              </div>
              <span className={styles.arrow}>→</span>
            </a>
          ))}
        </div>

        {/* Bottom bar */}
        <div className={styles.bottom}>
          <span>
            Diseñado y desarrollado por{" "}
            <strong>{nombre.split(" ").slice(0, 2).join(" ")}</strong>
          </span>
          <span className={styles.hecho}>
            Hecho con 💖 · React + Vite · {anio}
          </span>
        </div>
      </div>
    </footer>
  );
}
