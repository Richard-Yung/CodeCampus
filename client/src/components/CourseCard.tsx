import { Link } from "wouter";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import type { Course } from "@shared/schema";

interface CourseCardProps {
  course: Course & { categoryName?: string };
}

export function CourseCard({ course }: CourseCardProps) {
  const priceEuros = (course.price / 100).toFixed(2).replace(".", ",");

  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300 hover:shadow-lg" data-testid={`card-course-${course.id}`}>
      <div className="aspect-video overflow-hidden">
        <img
          src={course.imageUrl}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-3">
          {course.categoryName && (
            <Badge variant="secondary" className="text-xs" data-testid={`badge-category-${course.id}`}>
              {course.categoryName}
            </Badge>
          )}
          <span className="text-2xl font-bold text-primary" data-testid={`text-price-${course.id}`}>
            {priceEuros}€
          </span>
        </div>
        <h3 className="text-xl font-bold mb-2 line-clamp-2" data-testid={`text-title-${course.id}`}>
          {course.title}
        </h3>
        {course.shortDescription && (
          <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
            {course.shortDescription}
          </p>
        )}
        {course.duration && (
          <p className="text-sm text-muted-foreground">
            <span className="font-medium">Durée:</span> {course.duration}
          </p>
        )}
      </CardContent>
      <CardFooter className="p-6 pt-0 flex gap-2">
        <Link href={`/formations/${course.slug}`}>
          <Button variant="outline" className="flex-1" data-testid={`button-details-${course.id}`}>
            Voir les détails
          </Button>
        </Link>
        <Button asChild className="flex-1" data-testid={`button-buy-${course.id}`}>
          <a href={course.paymentLink} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4 mr-2" />
            Acheter
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
