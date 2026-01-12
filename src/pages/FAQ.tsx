import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
    const faqs = [
        {
            category: "Sobre Kundalini Yoga",
            questions: [
                {
                    question: "¿Qué es el Kundalini Yoga?",
                    answer: "El Kundalini Yoga es una tecnología ancestral que combina posturas físicas (asanas), técnicas de respiración (pranayama), meditación y el uso de mantras para despertar la energía vital y alcanzar estados elevados de consciencia. Es conocido como el 'Yoga de la Consciencia'."
                },
                {
                    question: "¿Necesito experiencia previa para comenzar?",
                    answer: "No, el Kundalini Yoga es accesible para todos los niveles. Nuestras clases están diseñadas para que tanto principiantes como practicantes avanzados puedan beneficiarse. Cada persona practica según sus propias capacidades."
                },
                {
                    question: "¿Qué debo llevar a mi primera clase?",
                    answer: "Solo necesitas ropa cómoda que permita el movimiento, una botella de agua y, si es posible, tu propia esterilla de yoga. También recomendamos traer una manta o chal para la relajación final."
                },
                {
                    question: "¿Cuáles son los beneficios del Kundalini Yoga?",
                    answer: "Los beneficios incluyen reducción del estrés, mayor claridad mental, mejora de la salud física, equilibrio emocional, aumento de energía vital, mejor calidad de sueño y una profunda conexión con tu ser interior."
                },
            ]
        },
        {
            category: "Sobre Shunia",
            questions: [
                {
                    question: "¿Quiénes son los fundadores de Shunia?",
                    answer: "Shunia fue fundada por Kirpal Kaur y Livtar Singh, profesores certificados por KRI (Kundalini Research Institute, USA) y entrenadores de la ATA (Aquarian Trainers Academy). Son pioneros en la enseñanza del Kundalini Yoga en el Perú."
                },
                {
                    question: "¿Qué significa 'Shunia'?",
                    answer: "Shunia es un término del Kundalini Yoga que significa 'cero' o 'vacío', representando un estado de consciencia profunda donde la mente está en completo silencio y receptividad."
                },
                {
                    question: "¿Cuántos años tiene Shunia?",
                    answer: "Shunia es la escuela pionera de Kundalini Yoga en el Perú con más de 15 años de experiencia compartiendo estas enseñanzas con pureza y devoción."
                },
            ]
        },
        {
            category: "Clases y Horarios",
            questions: [
                {
                    question: "¿Cuál es la duración de las clases?",
                    answer: "Las clases regulares de Kundalini Yoga tienen una duración de 90 minutos. También ofrecemos talleres y cursos con duraciones variables según el programa."
                },
                {
                    question: "¿Ofrecen clases online?",
                    answer: "Sí, ofrecemos tanto clases presenciales como opciones online para que puedas practicar desde donde te encuentres."
                },
                {
                    question: "¿Puedo probar una clase antes de inscribirme?",
                    answer: "¡Por supuesto! Te invitamos a asistir a una clase de prueba para experimentar el Kundalini Yoga y conocer nuestra comunidad."
                },
            ]
        },
        {
            category: "Formación de Instructores",
            questions: [
                {
                    question: "¿Qué certificación obtendré al completar la formación?",
                    answer: "Al completar nuestro programa de formación de 200 horas, recibirás la certificación de Nivel 1 de Instructor de Kundalini Yoga reconocida internacionalmente por KRI (Kundalini Research Institute)."
                },
                {
                    question: "¿Cuáles son los requisitos para la formación?",
                    answer: "No se requiere experiencia previa en yoga, aunque es recomendable haber practicado Kundalini Yoga al menos durante algunos meses. Lo más importante es tu compromiso y dedicación al aprendizaje."
                },
                {
                    question: "¿Cuánto dura el programa de formación?",
                    answer: "El programa de formación de Nivel 1 tiene una duración de 200 horas, distribuidas a lo largo de varios meses. El formato específico y las fechas se anuncian para cada nueva generación."
                },
                {
                    question: "¿Puedo enseñar después de completar la formación?",
                    answer: "Sí, al completar la formación y obtener tu certificación KRI, estarás calificado para enseñar Kundalini Yoga en cualquier parte del mundo."
                },
            ]
        },
        {
            category: "Pagos e Inscripciones",
            questions: [
                {
                    question: "¿Cómo me inscribo a las clases?",
                    answer: "Puedes inscribirte contactándonos a través de nuestro formulario de contacto, por WhatsApp o visitándonos directamente en nuestro centro."
                },
                {
                    question: "¿Ofrecen planes de pago para la formación?",
                    answer: "Sí, ofrecemos diferentes opciones de pago para hacer la formación más accesible. Contáctanos para conocer los detalles y planes disponibles."
                },
                {
                    question: "¿Hay descuentos disponibles?",
                    answer: "Ofrecemos descuentos especiales para estudiantes, grupos y pagos anticipados. Consulta con nosotros para conocer las promociones vigentes."
                },
            ]
        },
    ];

    return (
        <div className="min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto animate-fade-in">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">Preguntas Frecuentes</h1>
                        <p className="text-xl text-muted-foreground">
                            Encuentra respuestas a las preguntas más comunes sobre Kundalini Yoga, Shunia y nuestros programas
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto space-y-12">
                        {faqs.map((category, categoryIndex) => (
                            <div key={categoryIndex} className="animate-slide-up" style={{ animationDelay: `${categoryIndex * 0.1}s` }}>
                                <h2 className="text-3xl font-bold mb-6">{category.category}</h2>
                                <Accordion type="single" collapsible className="space-y-4">
                                    {category.questions.map((faq, index) => (
                                        <AccordionItem
                                            key={index}
                                            value={`${categoryIndex}-${index}`}
                                            className="bg-card rounded-lg px-6 border-none shadow-[var(--shadow-soft)]"
                                        >
                                            <AccordionTrigger className="text-left hover:no-underline py-6">
                                                <span className="text-lg font-semibold">{faq.question}</span>
                                            </AccordionTrigger>
                                            <AccordionContent className="text-foreground/80 pb-6">
                                                {faq.answer}
                                            </AccordionContent>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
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
                            ¿Tienes Más Preguntas?
                        </h2>
                        <p className="text-lg mb-8 text-primary-foreground/90">
                            Estamos aquí para ayudarte. No dudes en contactarnos para cualquier consulta adicional.
                        </p>
                        <a href="/contact">
                            <button className="px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-colors">
                                Contáctanos
                            </button>
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default FAQ;
