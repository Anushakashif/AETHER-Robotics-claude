"use client";

import { Navbar1 } from "@/components/ui/navbar-1";
import { PageTransition } from "@/components/ui/page-transition";
import Link from "next/link";

export default function PilotAccessPage() {
  return (
    <main className="min-h-screen bg-background antialiased">
      <Navbar1 />
      <PageTransition>
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                  Request Pilot Access
                </h1>
                <p className="text-muted-foreground text-lg">
                  Secure your spot in our Q2 2026 pilot program. Limited slots available for early adopters.
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="John"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Work Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="john@company.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Acme Inc."
                    required
                  />
                </div>

                <div>
                  <label htmlFor="role" className="block text-sm font-medium mb-2">
                    Job Title
                  </label>
                  <input
                    type="text"
                    id="role"
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Operations Manager"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="industry" className="block text-sm font-medium mb-2">
                    Industry
                  </label>
                  <select
                    id="industry"
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  >
                    <option value="">Select an industry</option>
                    <option value="manufacturing">Manufacturing</option>
                    <option value="warehousing">Warehousing</option>
                    <option value="logistics">Logistics</option>
                    <option value="automotive">Automotive</option>
                    <option value="electronics">Electronics</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="useCase" className="block text-sm font-medium mb-2">
                    Primary Use Case
                  </label>
                  <textarea
                    id="useCase"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    placeholder="Describe how you plan to deploy AETHER Prime in your operations..."
                    required
                  />
                </div>

                <div>
                  <label htmlFor="timeline" className="block text-sm font-medium mb-2">
                    Deployment Timeline
                  </label>
                  <select
                    id="timeline"
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  >
                    <option value="">Select a timeline</option>
                    <option value="immediate">Immediate (Q1 2026)</option>
                    <option value="q2">Q2 2026</option>
                    <option value="q3">Q3 2026</option>
                    <option value="q4">Q4 2026 or later</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-neutral-900 px-8 py-4 rounded-full font-medium hover:bg-neutral-200 transition-colors"
                >
                  Submit Request
                </button>
              </form>

              <div className="mt-12 text-center">
                <p className="text-sm text-muted-foreground">
                  Already have a question?{" "}
                  <Link href="/contact-sales" className="text-foreground font-medium hover:underline">
                    Contact Sales
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </PageTransition>
    </main>
  );
}
