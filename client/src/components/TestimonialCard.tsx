import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import type { Testimonial } from "@shared/schema";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="h-full" data-testid={`card-testimonial-${testimonial.id}`}>
      <CardContent className="p-6">
        <div className="flex gap-1 mb-4">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-primary text-primary" />
          ))}
        </div>
        <p className="text-foreground mb-6 italic">
          "{testimonial.content}"
        </p>
        <div className="flex items-center gap-3">
          {testimonial.avatarUrl && (
            <img
              src={testimonial.avatarUrl}
              alt={testimonial.name}
              className="h-12 w-12 rounded-full object-cover"
            />
          )}
          <div>
            <p className="font-semibold" data-testid={`text-name-${testimonial.id}`}>
              {testimonial.name}
            </p>
            {testimonial.role && (
              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
