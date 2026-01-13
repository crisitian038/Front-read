import './Footer.css'

export default function Footer() {
  return (
  <footer>
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col">
                    <h3>Red Educativa México</h3>
                    <p>Organización dedicada a la evaluación y mejora de la calidad educativa en México.</p>
                    <div class="social-icons">
                        <a href="https://www.facebook.com/RedEduMex/?locale=hi_IN" aria-label="Facebook"><i
                                class="fab fa-facebook-f"></i></a>
                        <a href="https://www.instagram.com/rededucativamexico/" aria-label="Instagram"><i
                                class="fab fa-instagram"></i></a>
                        <a href="https://www.tiktok.com/@rededucativamex" aria-label="TikTok"><i
                                class="fab fa-tiktok"></i></a>
                        <a href="https://www.youtube.com/channel/UCbrS7sdRFG_-SOpRV9okDXQ" aria-label="YouTube"><i
                                class="fab fa-youtube"></i></a>
                        <a href="https://x.com/RPre4t" aria-label="X"><i class="fab fa-x"></i></a>
                    </div>
                </div>

                <div class="footer-col">
                    <h3>Enlaces Rápidos</h3>
                    <ul>
                        <li><a href="#" id="footer-inicio">Inicio</a></li>
                        <li><a href="#" id="footer-nosotros">Nosotros</a></li>
                        <li><a href="#" id="footer-servicios">Oferta Educativa</a></li>
                        <li><a href="#" id="footer-ruta286">Ruta 286</a></li>
                        <li><a href="#" id="footer-sucursales">Sucursales</a></li>
                        <li><a href="#" id="footer-noticias">Noticias</a></li>
                        <li><a href="#" id="footer-contacto">Contacto</a></li>
                    </ul>
                </div>


                <div class="footer-col">
                    <h3>Contacto</h3>
                    <p><a
                            href="https://www.google.com/maps/place/Av.+Domingo+Diez+1520,+Lomas+de+la+Selva,+62270+Cuernavaca,+Mor.,+M%C3%A9xico/@18.956361,-99.236709,10z/data=!4m6!3m5!1s0x85cdde2a85e2657b:0x49e80332cb30641a!8m2!3d18.9563607!4d-99.2367087!16s%2Fg%2F11b8z9kfz4?hl=es-419&entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D"><i
                                class="fas fa-map-marker-alt"></i> Av. Domingo Diez 1520, Lomas de la Selva, 62270
                            Cuernavaca, Mor., México</a></p>
                    <p><i class="fas fa-phone"></i> 800 0440 189</p>
                    <p><i class="fas fa-envelope"></i> admin@rededucativamexico.org</p>
                    <p><i class="fas fa-clock"></i> Lunes a Viernes: 9:00 - 18:00 hrs</p>
                </div>
            </div>

            <div class="footer-bottom">
                <p>&copy; 2023 Red Educativa México. Todos los derechos reservados. | <a href="#">Aviso de
                        Privacidad</a></p>
            </div>
        </div>
    </footer>
  )
}
