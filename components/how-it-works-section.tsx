import { CalendarCheck, UserSearch, ClipboardCheck, ThumbsUp } from "lucide-react"

const steps = [
  {
    number: "1",
    icon: CalendarCheck,
    title: "Request a Service",
    description: "Tell us what you need—cleaning or cooking—along with your preferred date and time.",
  },
  {
    number: "2",
    icon: UserSearch,
    title: "Get Matched",
    description: "We match you with a vetted professional based on your needs and location in Uyo.",
  },
  {
    number: "3",
    icon: ClipboardCheck,
    title: "Service Delivered",
    description: "Your provider arrives on time, completes the work, and you confirm satisfaction.",
  },
  {
    number: "4",
    icon: ThumbsUp,
    title: "Rate & Repeat",
    description: "Leave feedback, save your favourite providers, and book again with ease.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-background px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">How It Works</p>
          <h2 className="mb-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Simple, reliable, respectful
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-muted-foreground">
            Getting help for your home should be straightforward. Here's how Gigsta works.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="absolute left-0 right-0 top-16 hidden h-0.5 bg-border lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.number} className="relative text-center">
                {/* Step Number Circle */}
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-background text-lg font-semibold text-primary">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-secondary">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>

                <h3 className="mb-2 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
