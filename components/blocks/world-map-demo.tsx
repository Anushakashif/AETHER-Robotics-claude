"use client";
import { WorldMap } from "@/components/ui/world-map";
import { motion } from "framer-motion";

export function WorldMapDemo() {
  return (
    <section id="solutions" className="py-20 md:py-32 w-full bg-black">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-bold text-3xl md:text-4xl tracking-tight text-white mb-4">
              Global Deployment Network
            </h2>
            <p className="text-neutral-300 text-lg max-w-2xl mx-auto">
              Active deployments across North America, Europe, and Asia-Pacific.
              24/7 support in all major time zones.
            </p>
          </motion.div>
          <div className="mt-12">
            <WorldMap
              lineColor="#60a5fa"
              dots={[
                {
                  start: {
                    lat: 42.3314,
                    lng: -83.0458,
                  },
                  end: {
                    lat: 37.7749,
                    lng: -122.4194,
                  },
                },
                {
                  start: { lat: 42.3314, lng: -83.0458 },
                  end: { lat: 48.8566, lng: 2.3522 },
                },
                {
                  start: { lat: 48.8566, lng: 2.3522 },
                  end: { lat: 51.5074, lng: -0.1278 },
                },
                {
                  start: { lat: 51.5074, lng: -0.1278 },
                  end: { lat: 35.6762, lng: 139.6503 },
                },
                {
                  start: { lat: 35.6762, lng: 139.6503 },
                  end: { lat: 1.3521, lng: 103.8198 },
                },
                {
                  start: { lat: 1.3521, lng: 103.8198 },
                  end: { lat: -33.8688, lng: 151.2093 },
                },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
