import { Navbar1 } from "@/components/ui/navbar-1";
import { SplineSceneBasic } from "@/components/blocks/spline-scene-basic";
import { EvervaultCardDemo } from "@/components/blocks/evervault-card-demo";
import { Feature108 } from "@/components/blocks/feature108";
import LogoCloudDemo from "@/components/blocks/logo-cloud-demo";
import { WorldMapDemo } from "@/components/blocks/world-map-demo";
import { FaqsSection } from "@/components/ui/faqs-1";
import { Testimonials } from "@/components/ui/testimonials-columns-1";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-background antialiased">
      {/* Navigation */}
      <Navbar1 />

      {/* Hero Section */}
      <section id="product" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
              Autonomous Labor at Human Scale
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
              AETHER Prime delivers full 8-hour shifts at $2.50/hour.
              Deploy today—no facility modifications required.
            </p>
          </div>
          <SplineSceneBasic />
        </div>
      </section>

      {/* Technology Demo */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Neural Intelligence, Real-World Execution
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              End-to-end AI that sees, reasons, and adapts—continuously improving across your entire fleet.
            </p>
          </div>
          <EvervaultCardDemo />
        </div>
      </section>

      {/* Features Section */}
      <Feature108 />

      {/* Logo Cloud */}
      <LogoCloudDemo />

      {/* World Map Section */}
      <WorldMapDemo />

      {/* Testimonials */}
      <Testimonials />

      {/* FAQs */}
      <section id="resources" className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4">
          <FaqsSection />
        </div>
      </section>

      {/* CTA Section */}
      <section id="demo" className="py-20 md:py-32 bg-neutral-900">
        <div className="container mx-auto px-4">
          <div className="bg-neutral-800 text-white rounded-3xl p-8 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Ready to Transform Your Operations?
            </h2>
            <p className="text-lg text-neutral-300 mb-8 max-w-2xl mx-auto">
              Pilot programs available Q2 2026. Limited slots for early adopters—secure your deployment today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/pilot-access" className="bg-white text-neutral-900 px-8 py-3 rounded-full font-medium hover:bg-neutral-200 transition-colors text-center">
                Request Pilot Access
              </Link>
              <Link href="/contact-sales" className="bg-neutral-700 text-white px-8 py-3 rounded-full font-medium hover:bg-neutral-600 transition-colors text-center">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="company" className="border-t py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">AETHER Prime</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Specifications</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Safety</a></li>
              </ul>
            </div>
            <div id="solutions">
              <h3 className="font-semibold mb-4">Solutions</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Manufacturing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Warehousing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Logistics</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Quality Inspection</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>&copy; 2026 AETHER Robotics. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
