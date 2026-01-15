import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Emem Udoh",
    role: "Business Owner",
    location: "Uyo",
    content:
      "Gigsta has been a blessing. I work long hours and knowing my home is taken care of by trustworthy professionals gives me peace of mind.",
    rating: 5,
  },
  {
    name: "Okon Bassey",
    role: "Bank Manager",
    location: "Uyo",
    content:
      "The verification process is thorough. I feel comfortable having Gigsta providers in my home. The quality of work is consistently excellent.",
    rating: 5,
  },
  {
    name: "Aniefiok Ekanem",
    role: "Gigsta Provider",
    location: "Uyo",
    content:
      "As a provider, I feel respected here. The fair pay, flexible schedule, and professional treatment make this the best platform I've worked with.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-secondary px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">Testimonials</p>
          <h2 className="mb-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Trusted by clients and providers
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-muted-foreground">
            Hear from the people who use Gigsta every day, both those who book services and those who provide them.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-border">
              <CardContent className="p-6">
                {/* Rating */}
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>

                {/* Quote */}
                <p className="mb-6 text-muted-foreground leading-relaxed">"{testimonial.content}"</p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-sm font-semibold text-primary">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role} • {testimonial.location}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
