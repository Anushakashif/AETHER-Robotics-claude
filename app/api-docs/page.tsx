"use client";

import { Navbar1 } from "@/components/ui/navbar-1";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  Book,
  Code,
  Copy,
  Check,
  ArrowRight,
  Download,
  ExternalLink,
  Terminal,
  Key,
  Server,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ApiDocsPage() {
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEndpoint(text);
    setTimeout(() => setCopiedEndpoint(null), 2000);
  };

  const apiEndpoints = [
    {
      method: "GET",
      endpoint: "/api/v1/robots",
      description: "List all robots in your fleet",
      response: `{
  "robots": [
    {
      "id": "robot_001",
      "name": "AETHER Prime #1",
      "status": "active",
      "location": { "x": 100, "y": 200 },
      "battery": 85
    }
  ]
}`,
    },
    {
      method: "POST",
      endpoint: "/api/v1/robots/{id}/tasks",
      description: "Assign a new task to a robot",
      response: `{
  "task": {
    "id": "task_123",
    "robot_id": "robot_001",
    "type": "pick_and_place",
    "status": "queued",
    "created_at": "2024-01-15T10:30:00Z"
  }
}`,
    },
    {
      method: "GET",
      endpoint: "/api/v1/robots/{id}/status",
      description: "Get real-time robot status",
      response: `{
  "robot": {
    "id": "robot_001",
    "status": "active",
    "current_task": "task_123",
    "battery": 85,
    "location": { "x": 100, "y": 200 }
  }
}`,
    },
    {
      method: "PUT",
      endpoint: "/api/v1/robots/{id}/configuration",
      description: "Update robot configuration",
      response: `{
  "configuration": {
    "robot_id": "robot_001",
    "speed": 0.8,
    "precision": "high",
    "updated_at": "2024-01-15T10:30:00Z"
  }
}`,
    },
    {
      method: "GET",
      endpoint: "/api/v1/analytics/performance",
      description: "Retrieve performance metrics",
      response: `{
  "metrics": {
    "total_tasks": 1250,
    "success_rate": 99.2,
    "avg_completion_time": "4.5h",
    "uptime": 98.5
  }
}`,
    },
    {
      method: "POST",
      endpoint: "/api/v1/tasks/train",
      description: "Initiate task training session",
      response: `{
  "training": {
    "id": "train_456",
    "status": "initiated",
    "estimated_duration": "2h",
    "started_at": "2024-01-15T10:30:00Z"
  }
}`,
    },
  ];

  const sdkExamples = [
    {
      language: "JavaScript",
      code: `const aether = require('aether-sdk');

// Initialize connection
const robot = await aether.connect('ROBOT_ID');

// Get status
const status = await robot.getStatus();
console.log(status);

// Assign task
await robot.assignTask({
  type: 'pick_and_place',
  location: { x: 100, y: 200 }
});`,
    },
    {
      language: "Python",
      code: `from aether_sdk import Robot

# Initialize connection
robot = Robot('ROBOT_ID')

# Get status
status = robot.get_status()
print(status)

# Assign task
robot.assign_task(
    task_type='pick_and_place',
    location={'x': 100, 'y': 200}
)`,
    },
    {
      language: "C++",
      code: `#include <aether/robot.h>

int main() {
    // Initialize connection
    auto robot = aether::Robot("ROBOT_ID");
    
    // Get status
    auto status = robot.getStatus();
    std::cout << status << std::endl;
    
    // Assign task
    robot.assignTask({
        .type = "pick_and_place",
        .location = {100, 200}
    });
    
    return 0;
}`,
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
            <Badge variant="outline" className="mb-4">API Reference</Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              REST API Documentation
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Complete API reference for integrating AETHER Prime robots into your applications.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="#endpoints">
                <Button className="rounded-full gap-2">
                  <Terminal className="h-4 w-4" /> View Endpoints
                </Button>
              </Link>
              <Link href="#sdks">
                <Button variant="outline" className="rounded-full gap-2">
                  <Code className="h-4 w-4" /> SDK Examples
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Authentication Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">Authentication</Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Getting Started
              </h2>
              <p className="text-muted-foreground text-lg">
                All API requests require authentication using an API key.
              </p>
            </div>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Key className="h-6 w-6 text-primary" />
                  <CardTitle>API Key Authentication</CardTitle>
                </div>
                <CardDescription>
                  Include your API key in the Authorization header of all requests.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-neutral-900 text-neutral-100 p-4 rounded-lg font-mono text-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-muted-foreground">Authorization Header</span>
                    <button
                      onClick={() => copyToClipboard("Authorization: Bearer YOUR_API_KEY")}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {copiedEndpoint === "Authorization: Bearer YOUR_API_KEY" ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  <code>Authorization: Bearer YOUR_API_KEY</code>
                </div>
                <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                  <p className="text-sm text-yellow-600">
                    <strong>Note:</strong> Replace <code>YOUR_API_KEY</code> with your actual API key. 
                    You can generate API keys in your AETHER dashboard.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* API Endpoints Section */}
      <section id="endpoints" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">Endpoints</Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                API Endpoints
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Complete reference for all available API endpoints.
              </p>
            </div>

            <div className="space-y-6">
              {apiEndpoints.map((endpoint, index) => (
                <motion.div
                  key={endpoint.endpoint}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <span
                            className={`px-3 py-1 rounded text-xs font-bold ${
                              endpoint.method === "GET"
                                ? "bg-green-500/20 text-green-600"
                                : endpoint.method === "POST"
                                ? "bg-blue-500/20 text-blue-600"
                                : endpoint.method === "PUT"
                                ? "bg-yellow-500/20 text-yellow-600"
                                : "bg-red-500/20 text-red-600"
                            }`}
                          >
                            {endpoint.method}
                          </span>
                          <code className="text-lg font-semibold">{endpoint.endpoint}</code>
                        </div>
                        <button
                          onClick={() => copyToClipboard(endpoint.endpoint)}
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {copiedEndpoint === endpoint.endpoint ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                      <CardDescription className="mt-2">{endpoint.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-neutral-900 text-neutral-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                        <pre>{endpoint.response}</pre>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SDK Examples Section */}
      <section id="sdks" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">SDKs</Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                SDK Examples
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Quick start examples for our official SDKs.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {sdkExamples.map((sdk, index) => (
                <motion.div
                  key={sdk.language}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <Code className="h-6 w-6 text-primary" />
                        <CardTitle>{sdk.language}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <pre className="bg-neutral-900 text-neutral-100 p-4 rounded-lg overflow-x-auto text-sm">
                        <code>{sdk.code}</code>
                      </pre>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/resources">
                <Button variant="outline" className="rounded-full gap-2">
                  <Download className="h-4 w-4" /> Download SDKs
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Rate Limits Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">Rate Limits</Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Usage Limits
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <Zap className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Standard</CardTitle>
                  <CardDescription>100 requests/minute</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Default rate limit for all API keys.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Server className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Enterprise</CardTitle>
                  <CardDescription>1000 requests/minute</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Available for enterprise customers.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Book className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Custom</CardTitle>
                  <CardDescription>Contact sales</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Custom limits for high-volume usage.
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.div>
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
              Need Help?
            </h2>
            <p className="text-neutral-300 text-lg mb-8 max-w-2xl mx-auto">
              Our support team is here to help you integrate AETHER Prime into your applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact-sales">
                <Button size="lg" className="rounded-full px-8">
                  Contact Support <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/resources">
                <Button size="lg" variant="outline" className="rounded-full px-8 bg-neutral-800 border-neutral-700 text-white hover:bg-neutral-700">
                  <ExternalLink className="mr-2 h-4 w-4" /> Back to Resources
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
