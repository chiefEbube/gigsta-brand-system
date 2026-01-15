import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, ChefHat, ArrowRight } from "lucide-react"

const services = [
  {
    icon: Sparkles,
    title: "Cleaning",
    description:
      "Deep cleaning, regular maintenance, and specialized services for your home or office. Our professionals bring their own supplies.",
    features: ["Deep cleaning", "Regular maintenance", "Move-in/out cleaning", "Office cleaning"],
    image: "/man-cleaning-floor-with-mop-full-shot.jpg",
  },
  {
    icon: ChefHat,
    title: "Cooking",
    description:
      "Skilled cooks for daily meals, meal prep, or special occasions. Traditional Nigerian cuisine and continental options available.",
    features: ["Daily meal preparation", "Meal planning", "Event catering", "Special dietary needs"],
    image: "/medium-shot-diabetic-woman-checking-her-glucose-level.jpg",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="bg-background px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">Our Services</p>
          <h2 className="mb-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Quality services for your daily life
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-muted-foreground">
            We start with what matters most, cleaning and cooking delivered by professionals who take pride in their
            work.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <Card key={service.title} className="group overflow-hidden border-border transition-shadow hover:shadow-md">
              <div className="aspect-4/3 overflow-hidden bg-muted">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  width={400}
                  height={300}
                />
              </div>
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <service.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
                </div>
                <p className="mb-4 text-muted-foreground">{service.description}</p>
                <ul className="mb-6 grid grid-cols-2 gap-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="group/btn w-full bg-transparent">
                  Book {service.title}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
