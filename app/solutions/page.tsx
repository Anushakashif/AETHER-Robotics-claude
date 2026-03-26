"use client";

import { Navbar1 } from "@/components/ui/navbar-1";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  Package,
  Factory,
  Truck,
  Eye,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Clock,
  Shield,
  Users,
} from "lucide-react";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SolutionsPage() {
  const solutions = [
    {
      value: "manufacturing",
      icon: Factory,
      label: "Manufacturing",
      title: "Manufacturing Automation",
      subtitle: "Precision assembly and production line operations",
      description: "Transform your manufacturing floor with autonomous robots that handle repetitive assembly tasks, machine tending, and quality inspection with unmatched consistency.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop",
      benefits: [
        "40% reduction in assembly line labor costs",
        "Consistent quality across all shifts",
        "Seamless integration with existing equipment",
        "Quick changeover between product lines",
        "24/7 operation with hot-swap batteries",
      ],
      useCases: [
        "Parts assembly and insertion",
        "Machine tending and loading",
        "Screw driving and fastening",
        "Quality inspection and testing",
        "Material handling between stations",
      ],
      stats: [
        { value: "40%", label: "Cost Reduction" },
        { value: "99.9%", label: "Quality Rate" },
        { value: "6mo", label: "Avg ROI" },
      ],
    },
    {
      value: "warehousing",
      icon: Package,
      label: "Warehousing",
      title: "Warehouse Operations",
      subtitle: "Intelligent picking, packing, and inventory management",
      description: "Optimize your warehouse with robots that autonomously pick items, pack orders, and manage inventory—reducing errors and accelerating fulfillment.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop",
      benefits: [
        "60% reduction in picking errors",
        "3x faster order fulfillment",
        "Real-time inventory tracking",
        "Reduced worker fatigue and injuries",
        "Scalable during peak seasons",
      ],
      useCases: [
        "Tote picking and sorting",
        "Order packing and labeling",
        "Inventory cycle counting",
        "Palletizing and depalletizing",
        "Returns processing",
      ],
      stats: [
        { value: "60%", label: "Error Reduction" },
        { value: "3x", label: "Faster Fulfillment" },
        { value: "85%", label: "Safety Improvement" },
      ],
    },
    {
      value: "logistics",
      icon: Truck,
      label: "Logistics",
      title: "Logistics & Distribution",
      subtitle: "Streamlined material flow and shipping operations",
      description: "Accelerate your distribution center with autonomous robots that handle sorting, loading, and material transport with precision and speed.",
      image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=800&auto=format&fit=crop",
      benefits: [
        "50% faster loading/unloading times",
        "Reduced shipping errors",
        "Continuous operation across shifts",
        "Optimized material flow",
        "Lower operational costs",
      ],
      useCases: [
        "Truck loading and unloading",
        "Conveyor loading",
        "Sortation and routing",
        "Cross-docking operations",
        "Last-mile preparation",
      ],
      stats: [
        { value: "50%", label: "Faster Loading" },
        { value: "45%", label: "Cost Savings" },
        { value: "99%", label: "On-Time Rate" },
      ],
    },
    {
      value: "inspection",
      icon: Eye,
      label: "Quality",
      title: "Quality Inspection",
      subtitle: "Automated visual inspection and defect detection",
      description: "Ensure product quality with AI-powered visual inspection that catches defects humans might miss, maintaining consistent standards across all production.",
      image: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800&auto=format&fit=crop",
      benefits: [
        "99.9% defect detection accuracy",
        "Consistent inspection standards",
        "Detailed quality documentation",
        "Reduced customer returns",
        "Continuous improvement insights",
      ],
      useCases: [
        "Visual defect detection",
        "Dimensional verification",
        "Surface inspection",
        "Assembly verification",
        "Packaging quality checks",
      ],
      stats: [
        { value: "99.9%", label: "Detection Rate" },
        { value: "70%", label: "Fewer Returns" },
        { value: "100%", label: "Documentation" },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-background antialiased">
      <Navbar1 />

      {/* Hero Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge variant="outline" className="mb-4">Solutions</Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Industry-Specific Automation
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Purpose-built solutions for manufacturing, warehousing, logistics, and quality inspection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact-sales">
                <Button size="lg" className="rounded-full px-8">
                  Talk to Solutions Team
                </Button>
              </Link>
              <Link href="/product">
                <Button size="lg" variant="outline" className="rounded-full px-8">
                  View Product Specs
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solutions Tabs */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="manufacturing" className="w-full">
            <TabsList className="flex flex-wrap justify-center gap-2 mb-12">
              {solutions.map((solution) => (
                <TabsTrigger
                  key={solution.value}
                  value={solution.value}
                  className="flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
                >
                  <solution.icon className="h-4 w-4" />
                  {solution.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {solutions.map((solution) => (
              <TabsContent key={solution.value} value={solution.value}>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto"
                >
                  <div className="space-y-6">
                    <Badge variant="secondary">{solution.subtitle}</Badge>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                      {solution.title}
                    </h2>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {solution.description}
                    </p>

                    <div className="grid grid-cols-3 gap-4 pt-4">
                      {solution.stats.map((stat) => (
                        <div key={stat.label} className="text-center p-4 rounded-lg bg-background border">
                          <p className="text-2xl font-bold text-primary">{stat.value}</p>
                          <p className="text-sm text-muted-foreground">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        Key Benefits
                      </h3>
                      <ul className="space-y-2">
                        {solution.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2">
                            <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg flex items-center gap-2">
                        <Package className="h-5 w-5 text-primary" />
                        Common Use Cases
                      </h3>
                      <ul className="space-y-2">
                        {solution.useCases.map((useCase) => (
                          <li key={useCase} className="flex items-start gap-2">
                            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-1" />
                            <span className="text-muted-foreground">{useCase}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <Link href="/pilot-access">
                        <Button className="rounded-full">
                          Start Pilot Program
                        </Button>
                      </Link>
                      <Link href="/contact-sales">
                        <Button variant="outline" className="rounded-full">
                          Learn More
                        </Button>
                      </Link>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border">
                      <img
                        src={solution.image}
                        alt={solution.title}
                        className="w-full h-[400px] md:h-[600px] object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">Industries</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Trusted Across Industries
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From automotive to electronics, AETHER Prime adapts to your specific needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: "Automotive",
                description: "Assembly, parts handling, quality inspection",
                image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&auto=format&fit=crop",
              },
              {
                title: "Electronics",
                description: "PCB assembly, component placement, testing",
                image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop",
              },
              {
                title: "E-commerce",
                description: "Order fulfillment, returns processing, sorting",
                image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=600&auto=format&fit=crop",
              },
              {
                title: "Food & Beverage",
                description: "Packaging, palletizing, quality control",
                image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=600&auto=format&fit=crop",
              },
              {
                title: "Pharmaceuticals",
                description: "Clean room operations, packaging, inspection",
                image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&auto=format&fit=crop",
              },
              {
                title: "3PL Services",
                description: "Multi-client warehousing, flexible operations",
                image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&auto=format&fit=crop",
              },
            ].map((industry) => (
              <Card key={industry.title} className="overflow-hidden hover:shadow-lg transition-all group cursor-pointer">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={industry.image}
                    alt={industry.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-5">
                  <h3 className="font-bold text-lg mb-2">{industry.title}</h3>
                  <p className="text-muted-foreground text-sm">{industry.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="py-20 md:py-32 bg-neutral-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge variant="outline" className="mb-4 bg-neutral-800 text-white border-neutral-700">
              ROI Analysis
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6">
              Measurable Business Impact
            </h2>
            <p className="text-neutral-300 text-lg mb-12">
              See the real impact AETHER Prime delivers across deployments
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {[
                { icon: TrendingUp, value: "40%", label: "Avg Cost Reduction" },
                { icon: Clock, value: "6mo", label: "Average ROI" },
                { icon: Shield, value: "85%", label: "Safety Improvement" },
                { icon: Users, value: "60%", label: "Productivity Gain" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-6 rounded-xl bg-neutral-800 border border-neutral-700"
                >
                  <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                  <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-sm text-neutral-400">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact-sales">
                <Button size="lg" className="rounded-full px-8">
                  Get Custom ROI Analysis
                </Button>
              </Link>
              <Link href="/pilot-access">
                <Button size="lg" variant="outline" className="rounded-full px-8 bg-neutral-800 border-neutral-700 text-white hover:bg-neutral-700">
                  Start Your Pilot
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              Find the Right Solution for Your Business
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Our solutions team will analyze your operations and recommend the optimal deployment strategy
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact-sales">
                <Button size="lg" className="rounded-full px-8">
                  Schedule Consultation <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/product">
                <Button size="lg" variant="outline" className="rounded-full px-8">
                  View Technical Specs
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
