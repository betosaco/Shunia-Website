import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Award, Heart, Users, Star } from "lucide-react";
import instructorImage from "@/assets/instructor.jpg";

const About = () => {
  const certifications = [
    "Profesores certificados por KRI (Kundalini Research Institute, USA)",
    "Entrenadores de la ATA (Aquarian Trainers Academy de KRI)",
    "Más de 15 años enseñando Kundalini Yoga",
    "Escuela pionera de Kundalini Yoga en el Perú",
  ];

  const achievements = [
    { icon: Users, label: "500+ Estudiantes", value: "Formados" },
    { icon: Award, label: "15+ Años", value: "de Experiencia" },
    { icon: Heart, label: "Escuela Pionera", value: "en Perú" },
    { icon: Star, label: "Certificación", value: "KRI & ATA" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Nuestros Fundadores</h1>
            <p className="text-xl text-muted-foreground">
              Kirpal Kaur & Livtar Singh - Pioneros del Kundalini Yoga en el Perú
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <img
                src={instructorImage}
                alt="Kirpal Kaur & Livtar Singh"
                className="rounded-2xl shadow-[var(--shadow-soft)] w-full max-w-md mx-auto"
              />
            </div>
            <div className="space-y-6 animate-slide-up">
              <h2 className="text-4xl font-bold">Kirpal Kaur & Livtar Singh</h2>
              <p className="text-lg text-foreground/80">
                Fundadores y directores de Shunia, la escuela pionera de Kundalini Yoga en el Perú.
                Con más de 15 años de experiencia, hemos dedicado nuestras vidas a compartir esta
                milenaria ciencia con pureza y devoción.
              </p>
              <p className="text-lg text-foreground/80">
                Luego de experimentar estas poderosas enseñanzas en nosotros mismos, las que
                produjeron un profundo cambio que transformó nuestra forma de percibir y vivir
                la vida, nos comprometimos a difundir el Kundalini Yoga con autenticidad y dedicación.
              </p>
              <p className="text-lg text-foreground/80">
                Desde la escuela, hemos guiado a cientos de estudiantes en su camino hacia el
                bienestar y la transformación personal, compartiendo la tecnología ancestral del
                Kundalini Yoga tal como fue enseñada por Yogi Bhajan.
              </p>
              <div className="pt-4">
                <h3 className="text-2xl font-semibold mb-4">Credenciales</h3>
                <ul className="grid grid-cols-1 gap-3">
                  {certifications.map((cert, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div
                  key={index}
                  className="text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Icon className="mx-auto mb-3" size={40} />
                  <div className="text-3xl font-bold mb-1">{achievement.value}</div>
                  <div className="text-primary-foreground/80">{achievement.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">
              Nuestra Filosofía de Enseñanza
            </h2>
            <div className="space-y-8">
              <div className="p-8 rounded-xl bg-muted/30 animate-slide-up">
                <h3 className="text-2xl font-semibold mb-4">Pureza y Devoción</h3>
                <p className="text-foreground/80">
                  Compartimos las enseñanzas del Kundalini Yoga tal como fueron transmitidas
                  por Yogi Bhajan, manteniendo la pureza de esta tecnología ancestral y
                  enseñando con profunda devoción y respeto.
                </p>
              </div>
              <div className="p-8 rounded-xl bg-muted/30 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <h3 className="text-2xl font-semibold mb-4">Transformación Personal</h3>
                <p className="text-foreground/80">
                  Creemos en el poder transformador del Kundalini Yoga. Nuestra misión es
                  guiar a cada estudiante en su viaje personal hacia el bienestar, la
                  consciencia y la realización de su máximo potencial.
                </p>
              </div>
              <div className="p-8 rounded-xl bg-muted/30 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <h3 className="text-2xl font-semibold mb-4">Comunidad y Apoyo</h3>
                <p className="text-foreground/80">
                  Cultivamos una comunidad cálida e inclusiva donde cada persona se siente
                  bienvenida, apoyada y empoderada para crecer. El yoga es un viaje que se
                  enriquece cuando se comparte con otros.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
