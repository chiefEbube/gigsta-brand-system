import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
  return (
    <footer id="providers" className="border-t border-border bg-card px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Provider CTA */}
        <div className="mb-12 rounded-xl bg-primary p-8 text-center text-primary-foreground sm:p-12">
          <h3 className="mb-3 text-2xl font-semibold sm:text-3xl">Ready to earn with dignity?</h3>
          <p className="mx-auto mb-6 max-w-xl text-primary-foreground/80">
            Join Gigsta as a service provider. Fair pay, flexible hours, and a platform that respects your skills.
          </p>
          <Button variant="secondary" size="lg">
            Apply as a Provider
          </Button>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">G</span>
              </div>
              <span className="text-xl font-semibold tracking-tight text-foreground">Gigsta</span>
            </div>
            <p className="mb-4 text-sm text-muted-foreground">
              Trust-based home services in Uyo, Nigeria. Connecting busy professionals with vetted providers.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                  Trust & Safety
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Support</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Stay Updated</h4>
            <p className="mb-3 text-sm text-muted-foreground">Get news about Gigsta's launch and services.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Enter email" className="h-9" />
              <Button size="sm">Join</Button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">© 2026 Gigsta. All rights reserved.</p>
          <p className="text-sm text-muted-foreground">Made with care in Uyo, Nigeria 🇳🇬</p>
        </div>
      </div>
    </footer>
  )
}
