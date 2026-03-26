"use client";

import { Navbar1 } from "@/components/ui/navbar-1";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  Rocket,
  Target,
  Lightbulb,
  Users,
  Globe,
  Award,
  TrendingUp,
  Heart,
  MapPin,
  Mail,
  Phone,
  ArrowRight,
  Briefcase,
} from "lucide-react";
import Link from "next/link";

export default function CompanyPage()
{
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "Democratizing automation to empower workers and businesses worldwide.",
    },
    {
      icon: Lightbulb,
      title: "Relentless Innovation",
      description: "Pushing the boundaries of what's possible in robotics and AI.",
    },
    {
      icon: Users,
      title: "Human-Centered",
      description: "Technology that augments human potential, not replaces it.",
    },
    {
      icon: Heart,
      title: "Integrity First",
      description: "Transparent, ethical, and responsible development of autonomous systems.",
    },
  ];

  const stats = [
    { value: "2019", label: "Founded" },
    { value: "500+", label: "Employees" },
    { value: "$250M", label: "Funding Raised" },
    { value: "50+", label: "Countries Served" },
    { value: "1000+", label: "Robots Deployed" },
    { value: "99.9%", label: "Uptime Rate" },
  ];

  const team = [
    {
      name: "Dr. Elena Vasquez",
      role: "CEO & Co-Founder",
      bio: "Former Tesla Robotics lead. PhD in Robotics from MIT.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop",
    },
    {
      name: "Marcus Chen",
      role: "CTO & Co-Founder",
      bio: "Ex-Boston Dynamics. MS in Computer Science from Stanford.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop",
    },
    {
      name: "Sarah Okonkwo",
      role: "VP of Engineering",
      bio: "Previously led automation at Amazon Robotics. 15+ years in robotics.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop",
    },
    {
      name: "James Morrison",
      role: "VP of Operations",
      bio: "Former McKinsey partner specializing in manufacturing transformation.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop",
    },
  ];

  const investors = [
    "Sequoia Capital",
    "Andreessen Horowitz",
    "Toyota Ventures",
    "Amazon Alexa Fund",
    "NVentures",
    "Playground Global",
  ];

  const careers = [
    {
      title: "Senior Robotics Engineer",
      department: "Engineering",
      location: "San Francisco, CA",
      type: "Full-time",
    },
    {
      title: "AI/ML Research Scientist",
      department: "Research",
      location: "Remote",
      type: "Full-time",
    },
    {
      title: "Field Applications Engineer",
      department: "Customer Success",
      location: "Detroit, MI",
      type: "Full-time",
    },
    {
      title: "Product Manager - Enterprise",
      department: "Product",
      location: "San Francisco, CA",
      type: "Full-time",
    },
  ];

  const offices = [
    {
      city: "San Francisco",
      address: "123 Innovation Drive, San Francisco, CA 94107",
      type: "Headquarters",
    },
    {
      city: "Detroit",
      address: "456 Manufacturing Blvd, Detroit, MI 48201",
      type: "Operations Center",
    },
    {
      city: "Munich",
      address: "789 Technologie Strasse, Munich, Germany 80331",
      type: "European HQ",
    },
    {
      city: "Tokyo",
      address: "321 Robotics Avenue, Tokyo, Japan 100-0001",
      type: "Asia Pacific HQ",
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
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge variant="outline" className="mb-4">About AETHER</Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Building the Future of Work
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8">
              We're on a mission to make autonomous labor accessible to businesses of all sizes—transforming industries while empowering workers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="#careers">
                <Button size="lg" className="rounded-full px-8">
                  View Open Positions
                </Button>
              </Link>
              <Link href="/contact-sales">
                <Button size="lg" variant="outline" className="rounded-full px-8">
                  Partner With Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Badge variant="outline">Our Mission</Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Autonomous Labor at Human Scale
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                AETHER Robotics was founded on a simple belief: automation should empower people, not replace them. We build robots that handle the repetitive, physically demanding tasks—freeing humans to focus on creative, strategic, and interpersonal work.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Our humanoid robots work alongside people, learning from their expertise and amplifying their capabilities. We're not just building machines; we're building a future where technology serves humanity.
              </p>
              <div className="flex gap-4 pt-4">
                <Link href="/product">
                  <Button className="rounded-full">
                    Explore Our Technology
                  </Button>
                </Link>
                <Link href="/solutions">
                  <Button variant="outline" className="rounded-full">
                    See Solutions
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop"
                  alt="AETHER Team"
                  className="w-full h-[400px] md:h-[500px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">Our Values</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              What Drives Us
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The principles that guide every decision we make
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full hover:shadow-lg transition-shadow">
                  <CardContent className="pt-8">
                    <value.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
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
              By the Numbers
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
              Growth & Impact
            </h2>
            <p className="text-neutral-300 text-lg max-w-2xl mx-auto">
              Scaling rapidly to meet global demand
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-xl bg-neutral-800 border border-neutral-700"
              >
                <p className="text-3xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-sm text-neutral-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">Leadership</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Industry veterans building the future of robotics
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-all group text-center">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-bold text-lg">{member.name}</h3>
                    <p className="text-primary text-sm mb-2">{member.role}</p>
                    <p className="text-muted-foreground text-sm">{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investors Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge variant="outline" className="mb-4">Backers</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Trusted by Leading Investors
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Backed by firms that believe in our vision
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-8 max-w-5xl mx-auto">
            {investors.map((investor, index) => (
              <motion.div
                key={investor}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="px-8 py-4 rounded-lg bg-background border shadow-sm"
              >
                <p className="font-semibold text-muted-foreground">{investor}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">Careers</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Join Our Mission
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Help us build the future of autonomous labor
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
            {careers.map((job, index) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="hover:shadow-lg transition-all cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                          {job.title}
                        </h3>
                        <p className="text-muted-foreground text-sm">{job.department}</p>
                      </div>
                      <Briefcase className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Award className="h-4 w-4" />
                        {job.type}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/careers">
              <Button size="lg" className="rounded-full gap-2">
                View All Open Positions <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Offices Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">Global Presence</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Our Offices
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Serving customers worldwide from strategic locations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {offices.map((office, index) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="p-5">
                    <Globe className="h-8 w-8 text-primary mb-3" />
                    <h3 className="font-bold text-lg mb-1">{office.city}</h3>
                    <p className="text-primary text-sm mb-2">{office.type}</p>
                    <p className="text-muted-foreground text-sm">{office.address}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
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
              Get in Touch
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Questions about our technology, careers, or partnership opportunities? We'd love to hear from you.
            </p>
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <a href="mailto:info@aetherrobotics.com" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="h-5 w-5" />
                info@aetherrobotics.com
              </a>
              <a href="tel:+15551234567" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="h-5 w-5" />
                +1 (555) 123-4567
              </a>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact-sales">
                <Button size="lg" className="rounded-full px-8">
                  Contact Our Team
                </Button>
              </Link>
              <Link href="/pilot-access">
                <Button size="lg" variant="outline" className="rounded-full px-8">
                  Request a Demo
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
