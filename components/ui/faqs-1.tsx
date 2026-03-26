'use client'

import React from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export function FaqsSection() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Frequently Asked Questions</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Everything you need to know about AETHER Prime. Can't find the answer? Contact our team.
        </p>
      </div>
      <Accordion
        type="single"
        collapsible
        className="w-full"
        defaultValue="item-1"
      >
        {questions.map((item) => (
          <AccordionItem
            value={item.id}
            key={item.id}
            className="border rounded-xl px-4"
          >
            <AccordionTrigger className="text-left font-medium hover:no-underline hover:bg-muted/50 py-4 px-2 rounded-lg transition-colors">
              {item.title}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-4 pr-4 pl-2">
              {item.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

const questions = [
  {
    id: 'item-1',
    title: 'What is AETHER Prime?',
    content:
      'AETHER Prime is a general-purpose humanoid robot designed for manufacturing, warehousing, and logistics. Standing 170 cm tall with a 30 kg payload capacity, it autonomously handles repetitive and physically demanding tasks—working full 8-hour shifts at a fraction of traditional labor costs.',
  },
  {
    id: 'item-2',
    title: 'How much does it cost?',
    content:
      '$29,900 per unit for standard deployments. Our Robot-as-a-Service (RaaS) plans start at $2.50/hour, which includes maintenance, software updates, and 24/7 remote support. Volume discounts and enterprise contracts available.',
  },
  {
    id: 'item-3',
    title: 'What tasks can it perform?',
    content:
      'Parts handling, machine tending, tote picking, palletizing, quality inspection, and material transport. AETHER Prime learns new tasks through demonstration—once programmed, the knowledge deploys fleet-wide through our shared learning system.',
  },
  {
    id: 'item-4',
    title: 'How long is deployment?',
    content:
      'Typical deployment takes 2-4 weeks from initial site assessment to full operation. Our team handles workflow integration, robot programming, and on-site training for your staff. Most customers see ROI within 6 months.',
  },
  {
    id: 'item-5',
    title: 'What safety features are included?',
    content:
      'Force-controlled actuators, 360-degree environmental awareness, emergency stop buttons, and collaborative operation modes. IP54 rated for dust and water resistance. ISO 10218 compliant for safe human-robot collaboration.',
  },
  {
    id: 'item-6',
    title: 'How does it compare to Tesla Optimus?',
    content:
      'AETHER Prime delivers 50% higher payload (30 kg vs 20 kg), 33% longer battery life (8 hrs vs 6 hrs), and is available for enterprise deployment today. We focus exclusively on industrial applications—no consumer market distractions.',
  },
  {
    id: 'item-7',
    title: 'What maintenance is required?',
    content:
      'Minimal maintenance—periodic software updates and annual inspections. 24/7 remote monitoring and support included with every deployment. On-site service contracts available for enterprise customers requiring guaranteed response times.',
  },
];
