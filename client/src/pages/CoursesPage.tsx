import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Course, Category } from "@shared/schema";

export default function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: courses, isLoading: coursesLoading } = useQuery<(Course & { categoryName: string })[]>({
    queryKey: ["/api/courses"],
  });

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const filteredCourses = selectedCategory
    ? courses?.filter(c => c.categoryId === selectedCategory)
    : courses;

  const activeCourses = filteredCourses?.filter(c => c.active) || [];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-card border-b py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">
            Toutes les formations
          </h1>
          <p className="text-xl text-muted-foreground">
            Explorez notre catalogue complet de formations en développement
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b py-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              data-testid="filter-all"
            >
              Toutes
            </Button>
            {categories?.map(category => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                data-testid={`filter-${category.slug}`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {coursesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <Card key={i} className="h-[400px] animate-pulse">
                  <div className="h-full bg-muted"></div>
                </Card>
              ))}
            </div>
          ) : activeCourses.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground">
                Aucune formation disponible dans cette catégorie pour le moment.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {activeCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
