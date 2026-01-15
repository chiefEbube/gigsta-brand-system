import Image from "next/image";
import { Button } from "@/components/ui/button"
import { Shield, Clock, Users } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-secondary px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-primary">Launching in Uyo, Nigeria</p>
            <h1 className="mb-6 text-balance text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Trusted help for your home, when you need it
            </h1>
            <p className="mb-8 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
              Connect with vetted cleaning and cooking professionals. Every provider is background-checked, trained, and
              committed to excellence.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="text-base">
                Book a Service
              </Button>
              <Button size="lg" variant="outline" className="text-base bg-transparent">
                Become a Provider
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-primary">
                  <Shield className="h-5 w-5" />
                  <span className="text-2xl font-semibold text-foreground">100%</span>
                </div>
                <p className="text-xs text-muted-foreground sm:text-sm">Vetted Providers</p>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-primary">
                  <Clock className="h-5 w-5" />
                  <span className="text-2xl font-semibold text-foreground">24h</span>
                </div>
                <p className="text-xs text-muted-foreground sm:text-sm">Booking Window</p>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-primary">
                  <Users className="h-5 w-5" />
                  <span className="text-2xl font-semibold text-foreground">500+</span>
                </div>
                <p className="text-xs text-muted-foreground sm:text-sm">Happy Clients</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative hidden lg:block">
            <div className="overflow-hidden rounded-2xl bg-muted">
              <Image
                src="/medium-shot-woman-doing-housework (1).jpg"
                alt="Professional Gigsta service provider"
                className="h-full w-full object-contain rounded-2xl"
                width={600}
                height={800}
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-8 -left-12 rounded-xl border border-border bg-card p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Background Verified</p>
                  <p className="text-xs text-muted-foreground">Every provider checked</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
