import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { TestimonialCard } from "@/components/TestimonialCard";
import { Code2, Smartphone, Globe, Mail, MessageCircle } from "lucide-react";
import type { Testimonial } from "@shared/schema";
import instructorImage from "@assets/generated_images/Instructor_professional_portrait_123a0482.png";

export default function AboutPage() {
  const { data: testimonials } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-card border-b py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">
            À propos
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Développeur Full Stack passionné, créateur de formations accessibles
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src={instructorImage}
                alt="Formateur professionnel"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Ma mission
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Passionné de développement depuis plusieurs années, j'ai conçu ces formations pour rendre l'apprentissage de la programmation accessible à tous, que vous soyez débutant ou professionnel cherchant à évoluer.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Mon objectif est de partager mes connaissances de manière claire et pratique, avec des formations préenregistrées que vous pouvez suivre à votre rythme, accessible à vie.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                En tant que développeur Full Stack, je travaille quotidiennement avec les technologies que j'enseigne. Mes formations sont le reflet de mon expérience terrain et des meilleures pratiques du secteur.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-center">
              Mes valeurs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Code2 className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Qualité</h3>
                  <p className="text-muted-foreground">
                    Des formations soigneusement préparées avec du contenu professionnel et à jour.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Globe className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Accessibilité</h3>
                  <p className="text-muted-foreground">
                    Prix abordables et accès à vie pour permettre à chacun d'apprendre.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Smartphone className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Pratique</h3>
                  <p className="text-muted-foreground">
                    Focus sur les compétences concrètes et les projets réels du marché.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials && testimonials.length > 0 && (
        <section className="py-16 lg:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-3xl lg:text-4xl font-bold mb-12 text-center">
              Témoignages
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.slice(0, 6).map(testimonial => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Services de développement
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-3xl mx-auto">
            Besoin d'un site web, d'une application mobile ou d'une solution e-commerce ?
            Développeur Full Stack à votre service.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              data-testid="button-telegram"
            >
              <a href="https://t.me/RichardYung" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5 mr-2" />
                Telegram
              </a>
            </Button>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
                data-testid="button-contact"
              >
                <Mail className="h-5 w-5 mr-2" />
                Contactez-moi
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
