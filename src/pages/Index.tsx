import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ClassCard from "@/components/ClassCard";
import TestimonialCard from "@/components/TestimonialCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Award, Heart, Users, TrendingUp } from "lucide-react";

import hathaImage from "@/assets/hatha-yoga.jpg";
import vinyasaImage from "@/assets/vinyasa-yoga.jpg";
import powerImage from "@/assets/power-yoga.jpg";

const Index = () => {
  const featuredOfferings = [
    {
      title: "Formación",
      description: "Programa de formación para instructores de Kundalini Yoga Nivel 1 certificado por KRI",
      duration: "200 horas",
      difficulty: "Todos los niveles" as const,
      image: hathaImage,
      students: 150,
    },
    {
      title: "Talleres",
      description: "Profundiza y expande tu conocimiento del Kundalini Yoga con talleres especializados",
      duration: "Variable",
      difficulty: "Todos los niveles" as const,
      image: vinyasaImage,
      students: 320,
    },
    {
      title: "Clases",
      description: "Practica con nosotros en clases regulares de Kundalini Yoga para todos los niveles",
      duration: "90 min",
      difficulty: "Todos los niveles" as const,
      image: powerImage,
      students: 450,
    },
  ];

  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Yoga Enthusiast",
      content: "Serenity Yoga transformed my life. The instructors are knowledgeable and the community is so supportive.",
      rating: 5,
    },
    {
      name: "David Chen",
      role: "Premium Member",
      content: "Best investment I've made in my wellness journey. The live sessions are incredible!",
      rating: 5,
    },
    {
      name: "Emma Rodriguez",
      role: "Beginner Yogi",
      content: "As a complete beginner, I felt welcomed and guided every step of the way.",
      rating: 5,
    },
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Bienestar Holístico",
      description: "Mejora tu salud física y mental a través de la práctica consciente del Kundalini Yoga",
    },
    {
      icon: Users,
      title: "Comunidad",
      description: "Únete a una comunidad de apoyo de practicantes comprometidos con su transformación",
    },
    {
      icon: Award,
      title: "Instructores Certificados",
      description: "Aprende con instructores certificados por KRI y entrenadores de la ATA",
    },
    {
      icon: TrendingUp,
      title: "Transformación Personal",
      description: "Experimenta un profundo cambio que transformará tu forma de percibir y vivir la vida",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Featured Classes */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">Nuestros Servicios</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Descubre nuestras ofertas de Kundalini Yoga diseñadas para transformar tu vida
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredOfferings.map((offering, index) => (
              <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <ClassCard {...offering} />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/classes">
              <Button size="lg" variant="outline">
                Ver Todas las Clases
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">¿Por Qué Elegir Shunia?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experimenta los beneficios transformadores del Kundalini Yoga con la escuela pionera en el Perú
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 rounded-lg bg-card hover:shadow-[var(--shadow-hover)] transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <Icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">Lo Que Dicen Nuestros Estudiantes</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Únete a cientos de estudiantes satisfechos en su viaje de bienestar
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <TestimonialCard {...testimonial} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Comienza Tu Transformación Hoy
            </h2>
            <p className="text-lg mb-8 text-primary-foreground/90">
              Únete a nuestra comunidad y comienza tu viaje hacia una vida más saludable y equilibrada
              a través del Kundalini Yoga.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/training">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Ver Programas de Formación
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                >
                  Contáctanos
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
