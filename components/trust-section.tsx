import { Shield, UserCheck, Lock, Phone, BadgeCheck, FileCheck } from "lucide-react"

const trustFeatures = [
  {
    icon: UserCheck,
    title: "Identity Verification",
    description:
      "Every provider submits valid government ID and undergoes identity verification before joining our platform.",
  },
  {
    icon: FileCheck,
    title: "Background Checks",
    description:
      "Comprehensive background screening including criminal records, previous employment, and character references.",
  },
  {
    icon: BadgeCheck,
    title: "Skills Assessment",
    description: "All providers complete practical assessments to demonstrate their competence before accepting jobs.",
  },
  {
    icon: Lock,
    title: "Secure Payments",
    description:
      "Your payment is held in escrow until the job is completed to your satisfaction. No cash exchanges needed.",
  },
  {
    icon: Shield,
    title: "Service Guarantee",
    description: "Not satisfied? We'll send another provider or refund your payment. Your trust is our priority.",
  },
  {
    icon: Phone,
    title: "24/7 Support",
    description: "Our local support team is always available to help resolve any issues quickly and fairly.",
  },
]

export function TrustSection() {
  return (
    <section id="trust" className="bg-secondary px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">Trust & Safety</p>
          <h2 className="mb-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Your safety is not negotiable
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-muted-foreground">
            We've built every part of Gigsta around trust. Here's how we keep you protected.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trustFeatures.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-sm"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
