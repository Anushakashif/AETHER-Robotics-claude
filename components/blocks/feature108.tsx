import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import { Zap, Brain, Shield } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface TabContent {
  badge: string;
  title: string;
  description: string;
  buttonText: string;
  imageSrc: string;
  imageAlt: string;
}

interface Tab {
  value: string;
  icon: React.ReactNode;
  label: string;
  content: TabContent;
}

interface Feature108Props {
  badge?: string;
  heading?: string;
  description?: string;
  tabs?: Tab[];
}

const Feature108 = ({
  badge = "Capabilities",
  heading = "Engineered for enterprise",
  description = "Industrial-grade hardware meets adaptive AI. Built for the demands of modern operations.",
  tabs = [
    {
      value: "tab-1",
      icon: <Zap className="h-auto w-4 shrink-0" />,
      label: "Performance",
      content: {
        badge: "Powerful",
        title: "Built for full shifts.",
        description:
          "30 kg payload, 6 km/h mobility, 8-hour continuous operation. Hot-swappable batteries enable 24/7 deployment without downtime.",
        buttonText: "View Full Specs",
        imageSrc:
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop",
        imageAlt: "Robot performance",
      },
    },
    {
      value: "tab-2",
      icon: <Brain className="h-auto w-4 shrink-0" />,
      label: "Intelligence",
      content: {
        badge: "Adaptive",
        title: "Learns from demonstration.",
        description:
          "Vision-based navigation and object recognition. Tasks taught once deploy fleet-wide. Continuously improves through shared learning.",
        buttonText: "Explore AI",
        imageSrc:
          "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop",
        imageAlt: "AI Intelligence",
      },
    },
    {
      value: "tab-3",
      icon: <Shield className="h-auto w-4 shrink-0" />,
      label: "Safety",
      content: {
        badge: "Certified",
        title: "Safe by design.",
        description:
          "Force-controlled actuators, 360° awareness, emergency stop. IP54 rated. ISO 10218 compliant for collaborative operation.",
        buttonText: "Safety Docs",
        imageSrc:
          "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800&auto=format&fit=crop",
        imageAlt: "Safety Systems",
      },
    },
  ],
}: Feature108Props) => {
  return (
    <section id="product" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-4 text-center">
          <Badge variant="outline" className="text-sm">{badge}</Badge>
          <h2 className="max-w-2xl text-3xl md:text-4xl font-bold tracking-tight">
            {heading}
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl">
            {description}
          </p>
        </div>
        <Tabs defaultValue={tabs[0].value} className="mt-12">
          <TabsList className="container flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
              >
                {tab.icon} {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <div className="mx-auto mt-10 max-w-screen-xl rounded-2xl bg-muted/50 p-6 md:p-12 lg:p-16">
            {tabs.map((tab) => (
              <TabsContent
                key={tab.value}
                value={tab.value}
                className="grid place-items-center gap-12 lg:grid-cols-2 lg:gap-16"
              >
                <div className="flex flex-col gap-5">
                  <Badge variant="secondary" className="w-fit">
                    {tab.content.badge}
                  </Badge>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight">
                    {tab.content.title}
                  </h3>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                    {tab.content.description}
                  </p>
                  <Button className="mt-2 w-fit gap-2" size="lg">
                    {tab.content.buttonText}
                  </Button>
                </div>
                <img
                  src={tab.content.imageSrc}
                  alt={tab.content.imageAlt}
                  className="rounded-2xl shadow-lg w-full h-[300px] object-cover"
                />
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  );
};

export { Feature108 };
