'use client';

import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"

export function SplineSceneBasic() {
  return (
    <Card className="w-full h-[500px] bg-gradient-to-br from-background to-muted relative overflow-hidden border rounded-2xl">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />

      <div className="flex h-full">
        {/* Left content */}
        <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            AETHER Prime
          </h1>
          <p className="mt-4 text-muted-foreground max-w-lg">
            170 cm · 65 kg · 30 kg payload · 8 hr battery
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">Manufacturing</span>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">Warehousing</span>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">Logistics</span>
          </div>
        </div>

        {/* Right content */}
        <div className="flex-1 relative">
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </div>
    </Card>
  )
}
