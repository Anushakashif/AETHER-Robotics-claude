import { LogoCloud } from "@/components/ui/logo-cloud-2";

export default function LogoCloudDemo() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-lg md:text-2xl font-medium text-muted-foreground tracking-tight">
            Trusted by industry leaders worldwide.
          </h2>
        </div>
        <LogoCloud />
      </div>
    </section>
  );
}
