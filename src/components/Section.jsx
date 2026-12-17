export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <header className="section-head">
          <h2>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
