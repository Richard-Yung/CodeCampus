import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { CourseCard } from "@/components/CourseCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { FAQSection } from "@/components/FAQSection";
import { Code2, Zap, Clock, Shield, Mail, MessageCircle, CheckCircle } from "lucide-react";
import type { Course, Category, Testimonial, Faq } from "@shared/schema";
import heroImage from "@assets/generated_images/Hero_workspace_developer_setup_ffe88015.png";
import instructorImage from "@assets/generated_images/Instructor_professional_portrait_123a0482.png";

export default function HomePage() {
  const { data: courses, isLoading: coursesLoading } = useQuery<(Course & { categoryName: string })[]>({
    queryKey: ["/api/courses"],
  });

  const { data: testimonials } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const { data: faqs } = useQuery<Faq[]>({
    queryKey: ["/api/faqs"],
  });

  const featuredCourses = courses?.filter(c => c.featured).slice(0, 6) || [];
  const featuredTestimonials = testimonials?.filter(t => t.featured).slice(0, 3) || [];
  const activeFaqs = faqs?.filter(f => f.active).slice(0, 5) || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden">
        {/* Background Image with Dark Wash */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Workspace développeur"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Apprenez à coder et créez vos propres projets
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Des formations préenregistrées accessibles à vie. Développement web et mobile à votre rythme.
            </p>
            <div className="flex flex-wrap gap-4 items-center mb-6">
              <Link href="/formations">
                <Button size="lg" className="text-lg px-8" data-testid="button-hero-formations">
                  Voir les formations
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
                  data-testid="button-hero-contact"
                >
                  Me contacter
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 text-white/80 text-sm">
              <span className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                8 formations disponibles
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Accès à vie
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Support réactif
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Présentation Rapide */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Pourquoi choisir nos formations ?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Des formations déjà prêtes, enregistrées en vidéo, accessibles à vie après paiement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Prix abordables</h3>
                <p className="text-muted-foreground">
                  Formations à seulement 6,10€ pour un accès illimité à vie.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Accès immédiat</h3>
                <p className="text-muted-foreground">
                  Recevez votre lien Google Drive automatiquement après paiement.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Contenu professionnel</h3>
                <p className="text-muted-foreground">
                  Formations créées par un développeur Full Stack expérimenté.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Catalogue Aperçu */}
      <section className="py-16 lg:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Formations populaires
            </h2>
            <p className="text-xl text-muted-foreground">
              Découvrez nos formations les plus demandées
            </p>
          </div>

          {coursesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <Card key={i} className="h-[400px] animate-pulse">
                  <div className="h-full bg-muted"></div>
                </Card>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                {featuredCourses.map(course => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
              <div className="text-center">
                <Link href="/formations">
                  <Button size="lg" variant="outline" data-testid="button-all-courses">
                    Voir toutes les formations
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Témoignages */}
      {featuredTestimonials.length > 0 && (
        <section className="py-16 lg:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                Ce que disent nos apprenants
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredTestimonials.map(testimonial => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {activeFaqs.length > 0 && (
        <section className="py-16 lg:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                Questions fréquentes
              </h2>
            </div>
            <FAQSection faqs={activeFaqs} />
          </div>
        </section>
      )}

      {/* Section Contact / Services */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Besoin d'un site ou d'une application ?
              </h2>
              <p className="text-xl mb-6 text-primary-foreground/90">
                Développeur Full Stack à votre service. Je crée des sites web, applications mobiles et solutions e-commerce sur mesure.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  data-testid="button-whatsapp"
                >
                  <a
                    href="https://t.me/RichardYung"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Telegram
                  </a>
                </Button>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
                    data-testid="button-contact-form"
                  >
                    <Mail className="h-5 w-5 mr-2" />
                    Formulaire de contact
                  </Button>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 text-center">
                  <Code2 className="h-12 w-12 mx-auto mb-3 text-primary-foreground" />
                  <h3 className="font-bold text-primary-foreground">Sites Web</h3>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 text-center">
                  <Code2 className="h-12 w-12 mx-auto mb-3 text-primary-foreground" />
                  <h3 className="font-bold text-primary-foreground">App Mobile</h3>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 col-span-2">
                <CardContent className="p-6 text-center">
                  <Code2 className="h-12 w-12 mx-auto mb-3 text-primary-foreground" />
                  <h3 className="font-bold text-primary-foreground">E-commerce</h3>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Section À propos Aperçu */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-2">
              <img
                src={instructorImage}
                alt="Formateur"
                className="rounded-2xl shadow-lg w-full"
              />
            </div>
            <div className="lg:col-span-3">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Votre formateur
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Passionné de développement, j'ai conçu ces formations pour aider les débutants et les professionnels à évoluer efficacement dans le monde du développement web et mobile.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Avec plusieurs années d'expérience en tant que développeur Full Stack, je partage mes connaissances à travers des formations pratiques et accessibles.
              </p>
              <Link href="/a-propos">
                <Button size="lg" variant="outline" data-testid="button-about">
                  En savoir plus
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
