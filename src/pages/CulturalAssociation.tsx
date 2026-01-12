import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Award, Heart, Users, Star, BookOpen, Target } from "lucide-react";
import instructorImage from "@/assets/instructor.jpg";

const CulturalAssociation = () => {
    const achievements = [
        { icon: Users, label: "500+ Estudiantes", value: "Formados" },
        { icon: Award, label: "15+ Años", value: "de Experiencia" },
        { icon: Heart, label: "Escuela Pionera", value: "en Perú" },
        { icon: Star, label: "Certificación", value: "KRI & ATA" },
    ];

    const values = [
        {
            icon: Heart,
            title: "Pureza y Devoción",
            description: "Compartimos las enseñanzas del Kundalini Yoga con autenticidad y dedicación",
        },
        {
            icon: BookOpen,
            title: "Tecnología Ancestral",
            description: "Preservamos y transmitimos esta milenaria ciencia con respeto a su tradición",
        },
        {
            icon: Users,
            title: "Comunidad",
            description: "Creamos un espacio de apoyo y transformación para todos nuestros estudiantes",
        },
        {
            icon: Target,
            title: "Transformación",
            description: "Guiamos a cada persona hacia el bienestar y la realización personal",
        },
    ];

    return (
        <div className="min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto animate-fade-in">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">Asociación Cultural Shunia</h1>
                        <p className="text-xl text-muted-foreground">
                            La escuela pionera de Kundalini Yoga en el Perú, dedicada a compartir esta
                            milenaria ciencia con pureza y devoción
                        </p>
                    </div>
                </div>
            </section>

            {/* Founders Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12 animate-fade-in">
                        <h2 className="text-4xl font-bold mb-4">Nuestros Fundadores</h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Kirpal Kaur & Livtar Singh
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="animate-fade-in">
                            <img
                                src={instructorImage}
                                alt="Kirpal Kaur & Livtar Singh"
                                className="rounded-2xl shadow-[var(--shadow-soft)] w-full max-w-md mx-auto"
                            />
                        </div>
                        <div className="space-y-6 animate-slide-up">
                            <h3 className="text-3xl font-bold">Fundadores y Directores de Shunia</h3>

                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-xl font-semibold mb-2">Credenciales:</h4>
                                    <ul className="space-y-2">
                                        <li className="flex items-start gap-2">
                                            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                                            <span>Profesores certificados por KRI (Kundalini Research Institute, USA)</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                                            <span>Entrenadores de la ATA (Aquarian Trainers Academy de KRI)</span>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="text-xl font-semibold mb-2">Nuestra Historia:</h4>
                                    <p className="text-foreground/80">
                                        Luego de experimentar estas poderosas enseñanzas en nosotros mismos, las que
                                        produjeron un profundo cambio que transformó nuestra forma de percibir y vivir
                                        la vida, nos comprometimos a difundir esta milenaria ciencia con pureza y devoción.
                                    </p>
                                    <p className="text-foreground/80 mt-4">
                                        Desde la escuela, hemos dedicado nuestros esfuerzos a compartir la tecnología
                                        ancestral del Kundalini Yoga, guiando a cientos de estudiantes en su camino hacia
                                        el bienestar y la transformación personal.
                                    </p>
                                </div>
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

            {/* Values Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12 animate-fade-in">
                        <h2 className="text-4xl font-bold mb-4">Nuestros Valores</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Los principios que guían nuestra misión de compartir el Kundalini Yoga
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => {
                            const Icon = value.icon;
                            return (
                                <div
                                    key={index}
                                    className="text-center p-6 rounded-lg bg-card hover:shadow-[var(--shadow-hover)] transition-all duration-300 animate-slide-up"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                                        <Icon className="text-primary" size={32} />
                                    </div>
                                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                                    <p className="text-muted-foreground text-sm">{value.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="py-20 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">
                            Descubre la Filosofía Yóguica
                        </h2>
                        <div className="space-y-8">
                            <div className="p-8 rounded-xl bg-card animate-slide-up">
                                <h3 className="text-2xl font-semibold mb-4">¿Qué es el Kundalini Yoga?</h3>
                                <p className="text-foreground/80">
                                    El Kundalini Yoga es una tecnología ancestral que combina posturas físicas,
                                    técnicas de respiración, meditación y el uso de mantras para despertar la
                                    energía dormida en cada ser humano y alcanzar estados elevados de consciencia.
                                </p>
                            </div>
                            <div className="p-8 rounded-xl bg-card animate-slide-up" style={{ animationDelay: '0.1s' }}>
                                <h3 className="text-2xl font-semibold mb-4">Beneficios de la Práctica</h3>
                                <p className="text-foreground/80">
                                    A través de la práctica regular, experimentarás mejoras en tu salud física,
                                    claridad mental, equilibrio emocional y una profunda conexión con tu ser interior.
                                    El Kundalini Yoga te brinda herramientas prácticas para vivir con mayor consciencia
                                    y plenitud.
                                </p>
                            </div>
                            <div className="p-8 rounded-xl bg-card animate-slide-up" style={{ animationDelay: '0.2s' }}>
                                <h3 className="text-2xl font-semibold mb-4">Para Todos los Niveles</h3>
                                <p className="text-foreground/80">
                                    No importa tu edad, condición física o experiencia previa. El Kundalini Yoga
                                    es accesible para todos y cada persona practica según sus propias capacidades.
                                    Te invitamos a experimentar esta transformadora práctica.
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

export default CulturalAssociation;
