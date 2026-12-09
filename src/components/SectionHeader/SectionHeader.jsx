import './SectionHeader.css'

/** Encabezado común de las secciones de la landing: etiqueta, título y descripción. */
function SectionHeader({ titleId, eyebrow, title, description }) {
  return (
    <header className="section-header">
      {eyebrow && <p className="section-header__eyebrow">{eyebrow}</p>}
      <h2 id={titleId} className="section-header__title">
        {title}
      </h2>
      {description && <p className="section-header__description">{description}</p>}
    </header>
  )
}

export default SectionHeader
