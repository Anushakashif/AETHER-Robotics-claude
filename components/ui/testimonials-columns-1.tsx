"use client";
import React from "react";
import { motion } from "framer-motion";


export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: typeof testimonials;
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <div className="p-6 rounded-2xl border bg-card shadow-sm max-w-xs w-full" key={i}>
                  <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
                  <div className="flex items-center gap-3 mt-5">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div className="flex flex-col">
                      <div className="font-medium text-sm text-foreground">{name}</div>
                      <div className="text-xs text-muted-foreground">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};

const testimonials = [
  {
    text: "AETHER Prime reduced our assembly line labor costs by 40% while improving quality consistency. ROI achieved within 6 months.",
    image: "https://i.pravatar.cc/150?img=11",
    name: "Michael Chen",
    role: "VP Manufacturing, AutoTech Industries",
  },
  {
    text: "Deployment was seamless. The robots integrated with our existing workflows without requiring any facility modifications.",
    image: "https://i.pravatar.cc/150?img=5",
    name: "Sarah Martinez",
    role: "Operations Director, GlobalLogistics",
  },
  {
    text: "We've deployed 50 units across three warehouses. Error rates dropped 60% and worker safety incidents are down 85%.",
    image: "https://i.pravatar.cc/150?img=13",
    name: "James Wilson",
    role: "COO, Distribution Plus",
  },
  {
    text: "The hot-swap battery system means 24/7 operation with zero downtime. This is the future of warehouse automation.",
    image: "https://i.pravatar.cc/150?img=3",
    name: "David Park",
    role: "CTO, Fulfillment Corp",
  },
  {
    text: "Training was straightforward. Our team learned to supervise and program the robots within a week.",
    image: "https://i.pravatar.cc/150?img=9",
    name: "Emily Rodriguez",
    role: "Plant Manager, Precision Manufacturing",
  },
  {
    text: "AETHER Prime handles our most repetitive tasks, freeing our workers for higher-value operations. Everyone wins.",
    image: "https://i.pravatar.cc/150?img=60",
    name: "Robert Thompson",
    role: "CEO, TechAssembly Inc",
  },
  {
    text: "The vision system is incredibly accurate. It identifies and handles parts with precision matching our best workers.",
    image: "https://i.pravatar.cc/150?img=1",
    name: "Lisa Chang",
    role: "Quality Director, Electronics Plus",
  },
  {
    text: "Support has been exceptional. The AETHER team responds within hours and continuously improves the software.",
    image: "https://i.pravatar.cc/150?img=8",
    name: "Amanda Foster",
    role: "Director of Automation, MegaRetail",
  },
  {
    text: "We evaluated Tesla Optimus and Figure, but AETHER offered the best combination of payload, battery life, and price.",
    image: "https://i.pravatar.cc/150?img=12",
    name: "Marcus Johnson",
    role: "Head of Robotics, Innovation Labs",
  },
];


const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);


const Testimonials = () => {
  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-2xl mx-auto text-center"
        >
          <div className="border rounded-full py-1 px-4 mb-4 inline-block">
            <span className="text-sm font-medium text-muted-foreground">Testimonials</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Proven Results
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg">
            Real deployments. Measurable ROI.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-12 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] max-h-[600px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  );
};

export { Testimonials };
