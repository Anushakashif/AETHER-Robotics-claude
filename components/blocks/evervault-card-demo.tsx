import React from "react";
import { EvervaultCard, Icon } from "@/components/ui/evervault-card";

export function EvervaultCardDemo() {
  return (
    <div className="border border-border/50 dark:border-border flex flex-col items-start max-w-sm mx-auto p-6 relative h-[28rem] rounded-2xl bg-card/50">
      <Icon className="absolute h-5 w-5 -top-2.5 -left-2.5 text-muted-foreground" />
      <Icon className="absolute h-5 w-5 -bottom-2.5 -left-2.5 text-muted-foreground" />
      <Icon className="absolute h-5 w-5 -top-2.5 -right-2.5 text-muted-foreground" />
      <Icon className="absolute h-5 w-5 -bottom-2.5 -right-2.5 text-muted-foreground" />

      <EvervaultCard text="AETHER" />

      <h2 className="text-foreground mt-6 text-base font-medium">
        Vision-based navigation with real-time adaptive reasoning.
      </h2>
    </div>
  );
}
