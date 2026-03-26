"use client";

import { Navbar1 } from "@/components/ui/navbar-1";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  Zap,
  Brain,
  Shield,
  Battery,
  Cpu,
  Eye,
  Hand,
  Gauge,
  Network,
  Download,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function ProductPage() {
  const specs = [
    { icon: Gauge, label: "Height", value: "170 cm" },
    { icon: Hand, label: "Payload", value: "30 kg" },
    { icon: Battery, label: "Battery Life", value: "8 hours" },
    { icon: Zap, label: "Speed", value: "6 km/h" },
    { icon: Cpu, label: "Processing", value: "Edge AI" },
    { icon: Eye, label: "Vision", value: "360° cameras" },
  ];

  const features = [
    {
      icon: Brain,
      title: "Neural Intelligence",
      description:
        "End-to-end AI that sees, reasons, and adapts. Vision-based navigation and object recognition with continuous fleet-wide learning.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop",
    },
    {
      icon: Zap,
      title: "All-Day Performance",
      description:
        "Hot-swappable batteries enable 24/7 operation. 30 kg payload capacity with precise force-controlled actuators for delicate tasks.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop",
    },
    {
      icon: Shield,
      title: "Enterprise Safety",
      description:
        "ISO 10218 compliant with force-limited joints, emergency stop, and collaborative operation modes. IP54 rated for industrial environments.",
      image: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800&auto=format&fit=crop",
    },
    {
      icon: Network,
      title: "Fleet Learning",
      description:
        "Tasks taught once deploy to all robots. Shared neural network continuously improves across your entire deployment.",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop",
    },
  ];

  const pricingPlans = [
    {
      name: "Robot-as-a-Service",
      price: "$2.50",
      period: "/hour",
      description: "Pay-per-use with full support",
      features: [
        "24/7 remote monitoring",
        "Maintenance included",
        "Software updates",
        "Hardware replacement",
        "Technical support",
      ],
      cta: "Start Pilot",
      popular: false,
    },
    {
      name: "Enterprise Purchase",
      price: "$29,900",
      period: "/unit",
      description: "One-time purchase with warranty",
      features: [
        "Full ownership",
        "2-year warranty",
        "On-site training",
        "Deployment support",
        "Priority support",
      ],
      cta: "Contact Sales",
      popular: true,
    },
    {
      name: "Fleet Deployment",
      price: "Custom",
      period: "",
      description: "For 50+ unit deployments",
      features: [
        "Volume discounts",
        "Custom integration",
        "Dedicated support team",
        "SLA guarantees",
        "On-site engineers",
      ],
      cta: "Talk to Sales",
      popular: false,
    },
  ];

  return (
    <main className="min-h-screen bg-background antialiased">
      <Navbar1 />

      {/* Hero Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge variant="outline" className="mb-4">AETHER Prime</Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Autonomous Humanoid Robot for Enterprise
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Full 8-hour shifts at $2.50/hour. Deploy today—no facility modifications required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/pilot-access">
                <Button size="lg" className="rounded-full px-8">
                  Request Pilot Access
                </Button>
              </Link>
              <Link href="/contact-sales">
                <Button size="lg" variant="outline" className="rounded-full px-8">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border">
              <img
                src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&auto=format&fit=crop"
                alt="AETHER Prime Robot"
                className="w-full h-[400px] md:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Specs Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Technical Specifications
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Engineered for demanding industrial environments
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {specs.map((spec, index) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <spec.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                    <p className="text-sm text-muted-foreground mb-1">{spec.label}</p>
                    <p className="text-2xl font-bold">{spec.value}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">Capabilities</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Built for Modern Operations
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Industrial-grade hardware meets adaptive AI
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6">
                    <feature.icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 md:py-32 bg-neutral-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4 bg-neutral-800 text-white border-neutral-700">
              Pricing
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
              Flexible Deployment Options
            </h2>
            <p className="text-neutral-300 text-lg max-w-2xl mx-auto">
              Choose the model that fits your operations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`relative h-full ${
                    plan.popular
                      ? "border-primary shadow-2xl scale-105"
                      : "hover:shadow-lg"
                  } transition-all`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-muted-foreground mb-4">{plan.description}</p>
                    <div className="mb-6">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground">{plan.period}</span>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={plan.name === "Enterprise Purchase" ? "/contact-sales" : "/pilot-access"}
                      className="block"
                    >
                      <Button
                        className={`w-full rounded-full ${
                          plan.popular ? "" : "variant-outline"
                        }`}
                        variant={plan.popular ? "default" : "outline"}
                      >
                        {plan.cta}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              Ready to See AETHER Prime in Action?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Schedule a demo or start your pilot program today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/pilot-access">
                <Button size="lg" className="rounded-full px-8">
                  Request Pilot Access <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="rounded-full px-8 gap-2">
                <Download className="h-4 w-4" /> Download Spec Sheet
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
