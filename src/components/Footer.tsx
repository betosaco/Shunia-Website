import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-heading text-2xl font-bold">Shunia</h3>
            <p className="text-sm text-primary-foreground/80">
              Escuela pionera de Kundalini Yoga en el Perú
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-secondary transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-secondary transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-secondary transition-colors" aria-label="YouTube">
                <Youtube size={20} />
              </a>
              <a href="mailto:tushardogra19@gmail.com" className="hover:text-secondary transition-colors" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/cultural-association" className="hover:text-secondary transition-colors">
                  Asociación Cultural
                </Link>
              </li>
              <li>
                <Link to="/training" className="hover:text-secondary transition-colors">
                  Formación
                </Link>
              </li>
              <li>
                <Link to="/classes" className="hover:text-secondary transition-colors">
                  Clases
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-secondary transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Recursos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/workshops" className="hover:text-secondary transition-colors">
                  Talleres
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-secondary transition-colors">
                  Cursos
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-secondary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-secondary transition-colors">
                  Preguntas Frecuentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>Lima, Perú</li>
              <li className="pt-2">
                <a href="tel:+51999999999" className="hover:text-secondary transition-colors">
                  +51 999 999 999
                </a>
              </li>
              <li>
                <a href="mailto:info@shunia.lat" className="hover:text-secondary transition-colors">
                  info@shunia.lat
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Shunia. Todos los derechos reservados.</p>
          <p>Desarrollado por <a href="https://www.linkedin.com/in/tushar-dogra-55b687240/" className="hover:text-secondary transition-colors">Tushar Dogra</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
