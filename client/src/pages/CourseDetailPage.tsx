import { useRoute, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CourseCard } from "@/components/CourseCard";
import { ExternalLink, Clock, BarChart, ArrowLeft, CheckCircle } from "lucide-react";
import type { Course } from "@shared/schema";

export default function CourseDetailPage() {
  const [, params] = useRoute("/formations/:slug");
  const slug = params?.slug;

  const { data: course, isLoading } = useQuery<Course & { categoryName: string }>({
    queryKey: ["/api/courses", slug],
    enabled: !!slug,
  });

  const { data: similarCourses } = useQuery<(Course & { categoryName: string })[]>({
    queryKey: ["/api/courses"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Formation introuvable</h1>
          <Link href="/formations">
            <Button>Retour aux formations</Button>
          </Link>
        </div>
      </div>
    );
  }

  const priceEuros = (course.price / 100).toFixed(2).replace(".", ",");
  const relatedCourses = similarCourses
    ?.filter(c => c.categoryId === course.categoryId && c.id !== course.id && c.active)
    .slice(0, 3) || [];

  return (
    <div className="min-h-screen bg-background">
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
        <Link href="/formations">
          <Button variant="ghost" data-testid="button-back">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux formations
          </Button>
        </Link>
      </div>

      {/* Hero Banner */}
      <section className="relative h-[400px] overflow-hidden">
        <img
          src={course.imageUrl}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
          <div className="max-w-5xl mx-auto">
            <Badge variant="secondary" className="mb-4" data-testid="badge-category">
              {course.categoryName}
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              {course.title}
            </h1>
            <div className="flex flex-wrap gap-6 items-center">
              <span className="text-3xl font-bold text-white">{priceEuros}€</span>
              <Button asChild size="lg" data-testid="button-buy-top">
                <a href={course.paymentLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-5 w-5 mr-2" />
                  Acheter maintenant
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Course Details */}
      <section className="py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Course Info Cards */}
            {course.duration && (
              <Card>
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Durée</p>
                    <p className="font-semibold">{course.duration}</p>
                  </div>
                </CardContent>
              </Card>
            )}
            {course.level && (
              <Card>
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BarChart className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Niveau</p>
                    <p className="font-semibold">{course.level}</p>
                  </div>
                </CardContent>
              </Card>
            )}
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Accès</p>
                  <p className="font-semibold">À vie</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Description */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Description de la formation</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-foreground leading-relaxed whitespace-pre-line">
                {course.description}
              </p>
            </div>
          </div>

          {/* Prerequisites */}
          {course.prerequisites && (
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-6">Prérequis</h2>
              <Card>
                <CardContent className="p-6">
                  <p className="text-foreground whitespace-pre-line">{course.prerequisites}</p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Purchase Info */}
          <Card className="bg-primary text-primary-foreground mb-12">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Comment ça marche ?</h3>
              <p className="text-lg mb-6 text-primary-foreground/90">
                Après votre paiement, vous recevrez automatiquement un lien Google Drive privé vous donnant accès à vie à la formation.
              </p>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto"
                data-testid="button-buy-bottom"
              >
                <a href={course.paymentLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-5 w-5 mr-2" />
                  Acheter pour {priceEuros}€
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Similar Courses */}
      {relatedCourses.length > 0 && (
        <section className="py-12 lg:py-16 bg-card">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-3xl lg:text-4xl font-bold mb-8">
              Formations similaires
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
