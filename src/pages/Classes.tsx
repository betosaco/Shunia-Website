import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClassCard from "@/components/ClassCard";

import hathaImage from "@/assets/hatha-yoga.jpg";
import vinyasaImage from "@/assets/vinyasa-yoga.jpg";
import meditationImage from "@/assets/meditation.jpg";

const Classes = () => {
  const allClasses = [
    {
      title: "Kundalini Yoga Básico",
      description: "Clase introductoria perfecta para principiantes. Aprende kriyas fundamentales, pranayama y meditación.",
      duration: "90 min",
      difficulty: "Beginner" as const,
      image: hathaImage,
      students: 234,
    },
    {
      title: "Sadhana Matutino",
      description: "Práctica temprana para despertar tu energía vital. Incluye kriyas dinámicas y meditación profunda.",
      duration: "120 min",
      difficulty: "Todos los niveles" as const,
      image: vinyasaImage,
      students: 189,
    },
    {
      title: "Meditación y Pranayama",
      description: "Sesión enfocada en técnicas de respiración y meditación para calmar la mente y elevar la consciencia.",
      duration: "60 min",
      difficulty: "Todos los niveles" as const,
      image: meditationImage,
      students: 312,
    },
    {
      title: "Kriyas de Sanación",
      description: "Secuencias específicas diseñadas para la sanación física, mental y emocional a través del Kundalini Yoga.",
      duration: "90 min",
      difficulty: "Intermediate" as const,
      image: hathaImage,
      students: 156,
    },
    {
      title: "Yoga para el Estrés",
      description: "Técnicas de Kundalini Yoga para manejar el estrés cotidiano y encontrar paz interior.",
      duration: "75 min",
      difficulty: "Beginner" as const,
      image: vinyasaImage,
      students: 267,
    },
    {
      title: "Chakra Balancing",
      description: "Trabaja con los siete chakras principales para equilibrar tu energía vital y alcanzar armonía.",
      duration: "90 min",
      difficulty: "Intermediate" as const,
      image: meditationImage,
      students: 198,
    },
    {
      title: "Kundalini Avanzado",
      description: "Para practicantes experimentados. Kriyas intensas y meditaciones profundas para transformación avanzada.",
      duration: "120 min",
      difficulty: "Advanced" as const,
      image: hathaImage,
      students: 145,
    },
    {
      title: "Yoga Restaurativo",
      description: "Práctica suave y relajante para restaurar el sistema nervioso y promover la sanación profunda.",
      duration: "75 min",
      difficulty: "Todos los niveles" as const,
      image: vinyasaImage,
      students: 176,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Nuestras Clases</h1>
            <p className="text-xl text-muted-foreground">
              Descubre la clase perfecta para tu viaje. Desde prácticas suaves hasta sesiones
              intensas, ofrecemos Kundalini Yoga para todos los niveles.
            </p>
          </div>
        </div>
      </section>

      {/* Classes Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {allClasses.map((classItem, index) => (
              <div
                key={index}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <ClassCard {...classItem} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Practica con Nosotros</h2>
            <p className="text-lg text-primary-foreground/90 mb-8">
              Nuestras clases de Kundalini Yoga están diseñadas para guiarte en tu transformación
              personal. Cada sesión combina kriyas, pranayama, meditación y mantras para despertar
              tu energía vital y elevar tu consciencia.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="animate-fade-in">
                <div className="text-4xl font-bold mb-2">20+</div>
                <div className="text-primary-foreground/80">Clases Semanales</div>
              </div>
              <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="text-4xl font-bold mb-2">450+</div>
                <div className="text-primary-foreground/80">Estudiantes Activos</div>
              </div>
              <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="text-4xl font-bold mb-2">15+</div>
                <div className="text-primary-foreground/80">Años de Experiencia</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Classes;
