import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, User } from "lucide-react";
import meditationImage from "@/assets/meditation.jpg";
import vinyasaImage from "@/assets/vinyasa-yoga.jpg";
import hathaImage from "@/assets/hatha-yoga.jpg";

const Blog = () => {
    const blogPosts = [
        {
            title: "El Prana y su Relación con los 7 Chakras",
            excerpt: "Descubre cómo la energía vital fluye a través de los centros energéticos del cuerpo y cómo el Kundalini Yoga puede ayudarte a equilibrarlos.",
            image: meditationImage,
            date: "27 Enero 2023",
            author: "Kirpal Kaur",
            category: "Filosofía",
        },
        {
            title: "Consideraciones Nutricionales para los Vegetarianos",
            excerpt: "Guía completa sobre nutrición vegetariana desde la perspectiva del yoga y el bienestar holístico.",
            image: hathaImage,
            date: "27 Enero 2023",
            author: "Livtar Singh",
            category: "Nutrición",
        },
        {
            title: "La Meditación y el Yoga Cambian el Cerebro, según Harvard",
            excerpt: "Estudios científicos demuestran los efectos transformadores de la meditación y el yoga en la estructura cerebral.",
            image: vinyasaImage,
            date: "27 Enero 2023",
            author: "Shunia",
            category: "Ciencia",
        },
        {
            title: "Kundalini Yoga, una Alternativa para Encontrar el Amor",
            excerpt: "Explora cómo el Kundalini Yoga puede ayudarte a desarrollar amor propio y atraer relaciones más saludables.",
            image: meditationImage,
            date: "27 Enero 2023",
            author: "Kirpal Kaur",
            category: "Bienestar",
        },
    ];

    return (
        <div className="min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto animate-fade-in">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">Blog</h1>
                        <p className="text-xl text-muted-foreground">
                            Artículos, reflexiones y enseñanzas sobre Kundalini Yoga, bienestar y transformación personal
                        </p>
                    </div>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {blogPosts.map((post, index) => (
                            <Card
                                key={index}
                                className="group overflow-hidden hover:shadow-[var(--shadow-hover)] transition-all duration-300 animate-slide-up"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <Badge className="absolute top-4 right-4 bg-primary/90">
                                        {post.category}
                                    </Badge>
                                </div>
                                <CardHeader>
                                    <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                                        {post.title}
                                    </CardTitle>
                                    <CardDescription className="line-clamp-2 text-base">
                                        {post.excerpt}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                            <Calendar size={16} />
                                            <span>{post.date}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <User size={16} />
                                            <span>{post.author}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="py-20 bg-primary text-primary-foreground">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center animate-fade-in">
                        <h2 className="text-4xl font-bold mb-6">Suscríbete a Nuestro Newsletter</h2>
                        <p className="text-lg mb-8 text-primary-foreground/90">
                            Recibe artículos, noticias y actualizaciones sobre nuestras clases, talleres y eventos especiales
                        </p>
                        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Tu correo electrónico"
                                className="flex-1 px-4 py-3 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-white/50"
                            />
                            <button
                                type="submit"
                                className="px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-colors"
                            >
                                Suscribirse
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Blog;
