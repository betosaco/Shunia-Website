import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Award, BookOpen, Users, Calendar } from "lucide-react";
import hathaImage from "@/assets/hatha-yoga.jpg";

const Training = () => {
    const programFeatures = [
        {
            icon: BookOpen,
            title: "Certificación KRI",
            description: "Programa certificado por el Kundalini Research Institute (USA)",
        },
        {
            icon: Users,
            title: "Instructores Expertos",
            description: "Aprende con Kirpal Kaur & Livtar Singh, entrenadores certificados de la ATA",
        },
        {
            icon: Calendar,
            title: "200 Horas",
            description: "Formación completa de nivel 1 para instructores de Kundalini Yoga",
        },
        {
            icon: Award,
            title: "Reconocimiento Internacional",
            description: "Certificación reconocida mundialmente para enseñar Kundalini Yoga",
        },
    ];

    return (
        <div className="min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto animate-fade-in">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">Formación de Instructores</h1>
                        <p className="text-xl text-muted-foreground">
                            Conviértete en instructor certificado de Kundalini Yoga Nivel 1 con el programa
                            reconocido internacionalmente por KRI
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                        <div className="animate-fade-in">
                            <img
                                src={hathaImage}
                                alt="Formación de Kundalini Yoga"
                                className="rounded-2xl shadow-[var(--shadow-soft)] w-full"
                            />
                        </div>
                        <div className="space-y-6 animate-slide-up">
                            <h2 className="text-4xl font-bold">Programa de Formación Nivel 1</h2>
                            <p className="text-lg text-foreground/80">
                                Nuestro programa de formación de 200 horas está diseñado para proporcionarte
                                una base sólida en la enseñanza del Kundalini Yoga. Aprenderás las técnicas,
                                filosofía y metodología necesarias para guiar a otros en su práctica.
                            </p>
                            <p className="text-lg text-foreground/80">
                                Como la escuela pionera de Kundalini Yoga en el Perú, hemos dedicado nuestros
                                esfuerzos a compartir esta tecnología ancestral con pureza y devoción, guiando
                                a cientos de estudiantes en su camino hacia el bienestar y la transformación personal.
                            </p>
                            <div className="pt-4">
                                <Link to="/contact">
                                    <Button size="lg">
                                        Solicitar Información
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {programFeatures.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <div
                                    key={index}
                                    className="text-center p-6 rounded-lg bg-card hover:shadow-[var(--shadow-hover)] transition-all duration-300 animate-slide-up"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                                        <Icon className="text-primary" size={32} />
                                    </div>
                                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Curriculum Section */}
            <section className="py-20 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">
                            Contenido del Programa
                        </h2>
                        <div className="space-y-6">
                            <div className="p-8 rounded-xl bg-card animate-slide-up">
                                <h3 className="text-2xl font-semibold mb-4">Técnicas de Kundalini Yoga</h3>
                                <p className="text-foreground/80">
                                    Aprende kriyas, pranayama, meditación, y el uso de mantras para la transformación personal.
                                </p>
                            </div>
                            <div className="p-8 rounded-xl bg-card animate-slide-up" style={{ animationDelay: '0.1s' }}>
                                <h3 className="text-2xl font-semibold mb-4">Filosofía Yóguica</h3>
                                <p className="text-foreground/80">
                                    Profundiza en las enseñanzas de Yogi Bhajan y la tradición del Kundalini Yoga.
                                </p>
                            </div>
                            <div className="p-8 rounded-xl bg-card animate-slide-up" style={{ animationDelay: '0.2s' }}>
                                <h3 className="text-2xl font-semibold mb-4">Metodología de Enseñanza</h3>
                                <p className="text-foreground/80">
                                    Desarrolla las habilidades necesarias para enseñar clases efectivas y transformadoras.
                                </p>
                            </div>
                            <div className="p-8 rounded-xl bg-card animate-slide-up" style={{ animationDelay: '0.3s' }}>
                                <h3 className="text-2xl font-semibold mb-4">Anatomía y Fisiología</h3>
                                <p className="text-foreground/80">
                                    Comprende el cuerpo humano y cómo el Kundalini Yoga afecta los sistemas físicos y energéticos.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-primary text-primary-foreground">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-3xl mx-auto animate-fade-in">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Comienza Tu Camino Como Instructor
                        </h2>
                        <p className="text-lg mb-8 text-primary-foreground/90">
                            Únete a nuestra próxima formación y transforma tu vida mientras aprendes a guiar a otros.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/contact">
                                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                                    Contáctanos
                                </Button>
                            </Link>
                            <Link to="/faq">
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                                >
                                    Preguntas Frecuentes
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

export default Training;
