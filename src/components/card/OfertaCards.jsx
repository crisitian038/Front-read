import './OfertaCards.css'

const carreras = [
  'Administración',
  'Derecho',
  'Contaduría',
  'Pedagogía',
  'Ingeniería',
  'Comunicación'
]

export default function OfertaCards() {
  return (
    <section className="oferta">
      <h2>Oferta Educativa</h2>
      <div className="grid">
        {carreras.map(c => (
          <div className="card" key={c}>
            <h3>{c}</h3>
            <p>Conoce más sobre esta carrera</p>
            <button>Ver más</button>
          </div>
        ))}
      </div>
    </section>
  )
}
