import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClassCard from "@/components/ClassCard";
import hathaImage from "@/assets/hatha-yoga.jpg";
import vinyasaImage from "@/assets/vinyasa-yoga.jpg";
import meditationImage from "@/assets/meditation.jpg";

const Courses = () => {
    const courses = [
        {
            title: "Introducción al Kundalini Yoga",
            description: "Curso de 4 semanas para principiantes que desean comenzar su viaje en el Kundalini Yoga",
            duration: "4 semanas",
            difficulty: "Beginner" as const,
            image: hathaImage,
            students: 78,
        },
        {
            title: "Meditación y Mindfulness",
            description: "Curso de 6 semanas enfocado en técnicas de meditación y consciencia plena",
            duration: "6 semanas",
            difficulty: "Todos los niveles" as const,
            image: meditationImage,
            students: 92,
        },
        {
            title: "Pranayama Esencial",
            description: "Curso de 5 semanas dedicado a dominar las técnicas de respiración del Kundalini Yoga",
            duration: "5 semanas",
            difficulty: "Intermediate" as const,
            image: vinyasaImage,
            students: 64,
        },
        {
            title: "Filosofía Yóguica",
            description: "Curso de 8 semanas explorando las enseñanzas filosóficas del Kundalini Yoga",
            duration: "8 semanas",
            difficulty: "Todos los niveles" as const,
            image: hathaImage,
            students: 55,
        },
        {
            title: "Kriyas de Transformación",
            description: "Curso de 6 semanas practicando kriyas específicas para la transformación personal",
            duration: "6 semanas",
            difficulty: "Intermediate" as const,
            image: vinyasaImage,
            students: 47,
        },
        {
            title: "Yoga para la Vida Diaria",
            description: "Curso de 4 semanas integrando el Kundalini Yoga en tu rutina cotidiana",
            duration: "4 semanas",
            difficulty: "Beginner" as const,
            image: meditationImage,
            students: 83,
        },
    ];

    return (
        <div className="min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto animate-fade-in">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">Cursos</h1>
                        <p className="text-xl text-muted-foreground">
                            Programas estructurados de varias semanas para profundizar tu práctica y conocimiento del Kundalini Yoga
                        </p>
                    </div>
                </div>
            </section>

            {/* Courses Grid */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {courses.map((course, index) => (
                            <div
                                key={index}
                                className="animate-slide-up"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                <ClassCard {...course} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Info Section */}
            <section className="py-20 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">
                            Aprendizaje Estructurado
                        </h2>
                        <div className="space-y-8">
                            <div className="p-8 rounded-xl bg-card animate-slide-up">
                                <h3 className="text-2xl font-semibold mb-4">Progresión Sistemática</h3>
                                <p className="text-foreground/80">
                                    Nuestros cursos están diseñados para guiarte paso a paso en tu desarrollo,
                                    construyendo sobre lo aprendido cada semana.
                                </p>
                            </div>
                            <div className="p-8 rounded-xl bg-card animate-slide-up" style={{ animationDelay: '0.1s' }}>
                                <h3 className="text-2xl font-semibold mb-4">Comunidad de Apoyo</h3>
                                <p className="text-foreground/80">
                                    Aprende junto a otros estudiantes comprometidos y crea conexiones significativas
                                    en tu viaje de transformación.
                                </p>
                            </div>
                            <div className="p-8 rounded-xl bg-card animate-slide-up" style={{ animationDelay: '0.2s' }}>
                                <h3 className="text-2xl font-semibold mb-4">Certificado de Finalización</h3>
                                <p className="text-foreground/80">
                                    Recibe un certificado al completar cada curso, reconociendo tu dedicación y logros.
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

export default Courses;
