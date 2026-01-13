import './Banner.css'
import bannerImg from '../../assets/images/banner.jpg'

export default function Banner() {
  return (
    <section
      className="banner"
      style={{ backgroundImage: `url(${bannerImg})` }}
    >
      <div className="overlay">
        <h2>Transforma tu experiencia en un título con validez oficial</h2>
        <p>
          Programas educativos basados en el Acuerdo 286 de la SEP
        </p>
      </div>
    </section>
  )
}
