"use client";

import { Navbar1 } from "@/components/ui/navbar-1";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { VideoModal } from "@/components/ui/video-modal";
import { motion } from "framer-motion";
import {
  Book,
  Code,
  LifeBuoy,
  FileText,
  Video,
  Download,
  Search,
  ArrowRight,
  ExternalLink,
  MessageSquare,
  Mail,
  Phone,
  Clock,
  CheckCircle2,
  Play,
  Folder,
  FileCode,
  Settings,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const documentationCategories = [
    {
      icon: Book,
      title: "Getting Started",
      description: "Quick start guides and initial setup instructions",
      links: [
        "Introduction to AETHER Prime",
        "Unboxing and Setup",
        "First Deployment Guide",
        "Safety Orientation",
      ],
    },
    {
      icon: Settings,
      title: "Configuration",
      description: "Customize and optimize your robot's performance",
      links: [
        "System Configuration",
        "Task Programming",
        "Vision System Setup",
        "Integration Guide",
      ],
    },
    {
      icon: Code,
      title: "API Reference",
      description: "Complete API documentation for developers",
      links: [
        "REST API Overview",
        "Authentication",
        "SDK Documentation",
        "Code Examples",
      ],
    },
    {
      icon: Zap,
      title: "Advanced Features",
      description: "Unlock the full potential of your deployment",
      links: [
        "Fleet Management",
        "Custom Task Training",
        "Analytics Dashboard",
        "Performance Optimization",
      ],
    },
  ];

  const apiEndpoints = [
    {
      method: "GET",
      endpoint: "/api/v1/robots",
      description: "List all robots in your fleet",
    },
    {
      method: "POST",
      endpoint: "/api/v1/robots/{id}/tasks",
      description: "Assign a new task to a robot",
    },
    {
      method: "GET",
      endpoint: "/api/v1/robots/{id}/status",
      description: "Get real-time robot status",
    },
    {
      method: "PUT",
      endpoint: "/api/v1/robots/{id}/configuration",
      description: "Update robot configuration",
    },
    {
      method: "GET",
      endpoint: "/api/v1/analytics/performance",
      description: "Retrieve performance metrics",
    },
    {
      method: "POST",
      endpoint: "/api/v1/tasks/train",
      description: "Initiate task training session",
    },
  ];

  const supportOptions = [
    {
      icon: MessageSquare,
      title: "Community Forum",
      description: "Connect with other AETHER users and experts",
      cta: "Join Discussion",
      href: "#",
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Get help from our support team within 24 hours",
      cta: "Send Email",
      href: "mailto:support@aetherrobotics.com",
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Priority phone support for enterprise customers",
      cta: "Call Now",
      href: "tel:+15551234567",
    },
    {
      icon: LifeBuoy,
      title: "Emergency Support",
      description: "24/7 emergency support for critical issues",
      cta: "Get Help",
      href: "tel:+15559999999",
    },
  ];

  const videoResources = [
    {
      title: "Product Overview",
      duration: "5:32",
      thumbnail: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&auto=format&fit=crop",
      category: "Introduction",
      videoId: "dQw4w9WgXcQ",
    },
    {
      title: "Setup and Deployment",
      duration: "12:45",
      thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&auto=format&fit=crop",
      category: "Tutorial",
      videoId: "dQw4w9WgXcQ",
    },
    {
      title: "Task Programming Basics",
      duration: "8:20",
      thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&auto=format&fit=crop",
      category: "Tutorial",
      videoId: "dQw4w9WgXcQ",
    },
    {
      title: "Advanced Fleet Management",
      duration: "15:10",
      thumbnail: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop",
      category: "Advanced",
      videoId: "dQw4w9WgXcQ",
    },
    {
      title: "Safety Best Practices",
      duration: "6:55",
      thumbnail: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=600&auto=format&fit=crop",
      category: "Safety",
      videoId: "dQw4w9WgXcQ",
    },
    {
      title: "Customer Success Stories",
      duration: "10:30",
      thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop",
      category: "Case Study",
      videoId: "dQw4w9WgXcQ",
    },
  ];

  const downloadableResources = [
    {
      icon: FileText,
      title: "Product Datasheet",
      description: "Complete technical specifications and capabilities",
      size: "2.4 MB",
      format: "PDF",
    },
    {
      icon: Folder,
      title: "Integration Guide",
      description: "Step-by-step integration instructions",
      size: "5.1 MB",
      format: "PDF",
    },
    {
      icon: FileCode,
      title: "SDK Package",
      description: "Software development kit for custom integrations",
      size: "15.8 MB",
      format: "ZIP",
    },
    {
      icon: Book,
      title: "User Manual",
      description: "Comprehensive operating instructions",
      size: "8.2 MB",
      format: "PDF",
    },
    {
      icon: CheckCircle2,
      title: "Safety Certification",
      description: "ISO compliance and safety documentation",
      size: "1.5 MB",
      format: "PDF",
    },
    {
      icon: Settings,
      title: "Configuration Templates",
      description: "Pre-built configurations for common use cases",
      size: "500 KB",
      format: "ZIP",
    },
  ];

  const faqs = [
    {
      question: "How do I get started with AETHER Prime?",
      answer: "Start by requesting a pilot program or contacting our sales team. We'll guide you through site assessment, deployment planning, and training.",
    },
    {
      question: "What kind of support is included?",
      answer: "All deployments include 24/7 remote monitoring, software updates, and technical support. Enterprise plans include dedicated support engineers.",
    },
    {
      question: "How do I access the API documentation?",
      answer: "API documentation is available in the Developer section. You'll need an active deployment to access your unique API keys.",
    },
    {
      question: "Where can I find training materials?",
      answer: "Our Video Tutorials section contains comprehensive training content. Additional in-person training is included with enterprise deployments.",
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge variant="outline" className="mb-4">Resources</Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Documentation & Support
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Everything you need to deploy, operate, and optimize your AETHER Prime robots.
            </p>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search documentation, guides, and more..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-full border bg-background hover:bg-accent hover:text-accent-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Documentation Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">Documentation</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Developer Resources
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive guides and API references for integration
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {documentationCategories.map((category) => (
              <Card key={category.title} className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <category.icon className="h-10 w-10 text-primary mb-2" />
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.links.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                        >
                          <ArrowRight className="h-3 w-3" />
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* API Reference Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-12 items-start max-w-7xl mx-auto"
          >
            <div className="space-y-6">
              <Badge variant="outline">API Reference</Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                REST API Documentation
              </h2>
              <p className="text-muted-foreground text-lg">
                Our comprehensive REST API allows you to control and monitor your fleet programmatically. Full SDK support for Python, JavaScript, and C++.
              </p>
              <div className="space-y-4">
                {apiEndpoints.map((endpoint) => (
                  <div
                    key={endpoint.endpoint}
                    className="p-4 rounded-lg bg-muted/50 border font-mono text-sm"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className={`px-2 py-1 rounded text-xs font-bold ${
                          endpoint.method === "GET"
                            ? "bg-green-500/20 text-green-600"
                            : endpoint.method === "POST"
                            ? "bg-blue-500/20 text-blue-600"
                            : "bg-yellow-500/20 text-yellow-600"
                        }`}
                      >
                        {endpoint.method}
                      </span>
                      <span className="text-foreground">{endpoint.endpoint}</span>
                    </div>
                    <p className="text-muted-foreground">{endpoint.description}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-4 pt-4">
                <Link href="/api-docs">
                  <Button className="rounded-full gap-2">
                    <Code className="h-4 w-4" /> View Full API Docs
                  </Button>
                </Link>
                <Link href="#">
                  <Button variant="outline" className="rounded-full gap-2">
                    <Download className="h-4 w-4" /> Download SDK
                  </Button>
                </Link>
              </div>
            </div>

            <div className="sticky top-8">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Start Example</CardTitle>
                  <CardDescription>Get your robot's status in seconds</CardDescription>
                </CardHeader>
                <CardContent>
                  <pre className="bg-neutral-900 text-neutral-100 p-4 rounded-lg overflow-x-auto text-sm">
                    <code>{`// Initialize SDK
const aether = require('aether-sdk');
const robot = await aether.connect('ROBOT_ID');
const status = await robot.getStatus();
console.log(status);`}</code>
                  </pre>
                  <div className="mt-4 flex gap-2">
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">JavaScript</Badge>
                    <Badge variant="secondary">C++</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Video Tutorials Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">Video Tutorials</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Learn by Watching
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Step-by-step video guides for every aspect of AETHER Prime
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {videoResources.map((video) => (
              <Card key={video.title} className="overflow-hidden hover:shadow-lg transition-all group cursor-pointer">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                      <Play className="h-8 w-8 text-primary ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/80 text-white text-xs">
                    {video.duration}
                  </div>
                </div>
                <CardContent className="p-4">
                  <Badge variant="secondary" className="mb-2 text-xs">
                    {video.category}
                  </Badge>
                  <h3 className="font-semibold">{video.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="#">
              <Button variant="outline" className="rounded-full gap-2">
                <Video className="h-4 w-4" /> View All Tutorials
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Downloads Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">Downloads</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Downloadable Resources
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Essential documents and tools for your deployment
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {downloadableResources.map((resource) => (
              <Card key={resource.title} className="hover:shadow-lg transition-all cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <resource.icon className="h-10 w-10 text-primary" />
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{resource.format}</span>
                      <span>•</span>
                      <span>{resource.size}</span>
                    </div>
                  </div>
                  <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{resource.description}</p>
                  <div className="mt-4 flex items-center text-sm text-primary">
                    <Download className="h-4 w-4 mr-1" />
                    Download
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">Support</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Get Help
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Multiple ways to get the assistance you need
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {supportOptions.map((option) => (
              <Card key={option.title} className="text-center h-full hover:shadow-lg transition-shadow">
                <CardContent className="pt-8">
                  <option.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">{option.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {option.description}
                  </p>
                  <Link href={option.href}>
                    <Button variant="outline" size="sm" className="rounded-full">
                      {option.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl mx-auto"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">FAQ</Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground text-lg">
                Quick answers to common questions
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <Card key={faq.question}>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-lg mb-2">{faq.question}</h3>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/contact-sales">
                <Button variant="outline" className="rounded-full gap-2">
                  <MessageSquare className="h-4 w-4" /> Ask a Question
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-neutral-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6">
              Still Need Help?
            </h2>
            <p className="text-neutral-300 text-lg mb-8 max-w-2xl mx-auto">
              Our support team is available 24/7 to assist with any questions or issues.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact-sales">
                <Button size="lg" className="rounded-full px-8">
                  Contact Support <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/pilot-access">
                <Button size="lg" variant="outline" className="rounded-full px-8 bg-neutral-800 border-neutral-700 text-white hover:bg-neutral-700">
                  <Clock className="mr-2 h-4 w-4" /> Schedule a Call
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
