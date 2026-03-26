"use client";

import { Navbar1 } from "@/components/ui/navbar-1";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  Briefcase,
  MapPin,
  Award,
  ArrowRight,
  Search,
  Filter,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function CareersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");

  const departments = ["all", "Engineering", "Research", "Product", "Customer Success", "Operations"];

  const careers = [
    {
      title: "Senior Robotics Engineer",
      department: "Engineering",
      location: "San Francisco, CA",
      type: "Full-time",
      description: "Lead the development of next-generation robotic systems and control algorithms.",
    },
    {
      title: "AI/ML Research Scientist",
      department: "Research",
      location: "Remote",
      type: "Full-time",
      description: "Push the boundaries of computer vision and reinforcement learning for robotics.",
    },
    {
      title: "Field Applications Engineer",
      department: "Customer Success",
      location: "Detroit, MI",
      type: "Full-time",
      description: "Work directly with customers to deploy and optimize AETHER Prime robots.",
    },
    {
      title: "Product Manager - Enterprise",
      department: "Product",
      location: "San Francisco, CA",
      type: "Full-time",
      description: "Define product strategy and roadmap for enterprise automation solutions.",
    },
    {
      title: "Embedded Systems Engineer",
      department: "Engineering",
      location: "San Francisco, CA",
      type: "Full-time",
      description: "Design and implement low-level control systems for humanoid robots.",
    },
    {
      title: "Computer Vision Engineer",
      department: "Research",
      location: "Munich, Germany",
      type: "Full-time",
      description: "Develop state-of-the-art perception systems for autonomous navigation.",
    },
    {
      title: "Manufacturing Operations Manager",
      department: "Operations",
      location: "Detroit, MI",
      type: "Full-time",
      description: "Oversee production operations and ensure quality standards.",
    },
    {
      title: "Technical Program Manager",
      department: "Engineering",
      location: "Tokyo, Japan",
      type: "Full-time",
      description: "Coordinate cross-functional teams to deliver complex robotics projects.",
    },
  ];

  const filteredCareers = careers.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDepartment = selectedDepartment === "all" || job.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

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
            <Badge variant="outline" className="mb-4">Careers</Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Build the Future With Us
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Join a team of world-class engineers, researchers, and operators building the next generation of autonomous systems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="#openings">
                <Button size="lg" className="rounded-full px-8">
                  View Open Positions
                </Button>
              </Link>
              <Link href="/company">
                <Button size="lg" variant="outline" className="rounded-full px-8">
                  Learn About AETHER
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">Benefits</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Why Work at AETHER?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We invest in our team with comprehensive benefits and growth opportunities
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: "Competitive Compensation",
                description: "Industry-leading salary, equity, and performance bonuses",
              },
              {
                title: "Health & Wellness",
                description: "Premium medical, dental, and vision coverage for you and your family",
              },
              {
                title: "Learning & Development",
                description: "Annual stipend for conferences, courses, and professional growth",
              },
              {
                title: "Flexible Work",
                description: "Remote-friendly policies and flexible hours to support work-life balance",
              },
              {
                title: "Cutting-Edge Tech",
                description: "Work with the latest robotics, AI, and automation technologies",
              },
              {
                title: "Impact",
                description: "See your work transform real-world operations and empower workers",
              },
              {
                title: "Team Culture",
                description: "Collaborative, inclusive environment with regular team events",
              },
              {
                title: "Relocation Support",
                description: "Comprehensive relocation assistance for international hires",
              },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section id="openings" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge variant="outline" className="mb-4">Open Positions</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Join Our Team
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
              Find your perfect role at AETHER Robotics
            </p>
          </motion.div>

          {/* Search and Filter */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by title, department, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-full border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="pl-12 pr-8 py-3 rounded-full border bg-background focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer"
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept === "all" ? "All Departments" : dept}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Job Listings */}
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-12">
            {filteredCareers.map((job, index) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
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
                    <p className="text-muted-foreground text-sm mb-4">{job.description}</p>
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
                    <div className="mt-4">
                      <Link href="/contact-sales">
                        <Button variant="outline" size="sm" className="rounded-full">
                          Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredCareers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                No positions found matching your criteria.
              </p>
              <Button
                variant="outline"
                className="mt-4 rounded-full"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedDepartment("all");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}

          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              Don't see a role that fits? We're always looking for exceptional talent.
            </p>
            <Link href="/contact-sales">
              <Button size="lg" className="rounded-full gap-2">
                Send Us Your Resume <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-neutral-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6">
              Ready to Make an Impact?
            </h2>
            <p className="text-neutral-300 text-lg mb-8 max-w-2xl mx-auto">
              Join us in building the future of autonomous labor and transforming industries worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="#openings">
                <Button size="lg" className="rounded-full px-8">
                  View All Positions
                </Button>
              </Link>
              <Link href="/company">
                <Button size="lg" variant="outline" className="rounded-full px-8 bg-neutral-800 border-neutral-700 text-white hover:bg-neutral-700">
                  Learn About Our Culture
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
