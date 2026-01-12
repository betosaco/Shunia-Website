import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClassCard from "@/components/ClassCard";
import vinyasaImage from "@/assets/vinyasa-yoga.jpg";
import meditationImage from "@/assets/meditation.jpg";
import hathaImage from "@/assets/hatha-yoga.jpg";

const Workshops = () => {
    const workshops = [
        {
            title: "Meditación Profunda",
            description: "Taller intensivo de meditación para profundizar tu práctica y alcanzar estados elevados de consciencia",
            duration: "4 horas",
            difficulty: "Todos los niveles" as const,
            image: meditationImage,
            students: 45,
        },
        {
            title: "Pranayama Avanzado",
            description: "Explora técnicas avanzadas de respiración para controlar y dirigir la energía vital",
            duration: "3 horas",
            difficulty: "Intermediate" as const,
            image: vinyasaImage,
            students: 32,
        },
        {
            title: "Kriyas de Sanación",
            description: "Aprende kriyas específicas para la sanación física, mental y emocional",
            duration: "5 horas",
            difficulty: "Todos los niveles" as const,
            image: hathaImage,
            students: 38,
        },
        {
            title: "Mantras y Sonido",
            description: "Descubre el poder transformador del sonido sagrado y los mantras en el Kundalini Yoga",
            duration: "3 horas",
            difficulty: "Beginner" as const,
            image: meditationImage,
            students: 52,
        },
        {
            title: "Chakras y Energía",
            description: "Profundiza en el sistema de chakras y aprende a equilibrar tu energía vital",
            duration: "4 horas",
            difficulty: "Intermediate" as const,
            image: vinyasaImage,
            students: 41,
        },
        {
            title: "Yoga para el Estrés",
            description: "Técnicas específicas de Kundalini Yoga para manejar y reducir el estrés cotidiano",
            duration: "3 horas",
            difficulty: "Todos los niveles" as const,
            image: hathaImage,
            students: 67,
        },
    ];

    return (
        <div className="min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto animate-fade-in">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">Talleres</h1>
                        <p className="text-xl text-muted-foreground">
                            Profundiza y expande tu conocimiento del Kundalini Yoga con nuestros talleres especializados
                        </p>
                    </div>
                </div>
            </section>

            {/* Workshops Grid */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {workshops.map((workshop, index) => (
                            <div
                                key={index}
                                className="animate-slide-up"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                <ClassCard {...workshop} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Info Section */}
            <section className="py-20 bg-primary text-primary-foreground">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-4xl font-bold mb-6">Talleres Transformadores</h2>
                        <p className="text-lg text-primary-foreground/90 mb-8">
                            Nuestros talleres están diseñados para llevarte más profundo en aspectos específicos
                            del Kundalini Yoga. Cada taller es una oportunidad única para expandir tu práctica
                            y comprensión de esta milenaria ciencia.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                            <div className="animate-fade-in">
                                <div className="text-4xl font-bold mb-2">15+</div>
                                <div className="text-primary-foreground/80">Talleres al Año</div>
                            </div>
                            <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                                <div className="text-4xl font-bold mb-2">300+</div>
                                <div className="text-primary-foreground/80">Participantes</div>
                            </div>
                            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                                <div className="text-4xl font-bold mb-2">10+</div>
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

export default Workshops;
