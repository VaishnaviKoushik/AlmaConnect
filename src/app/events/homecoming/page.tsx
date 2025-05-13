// src/app/events/homecoming/page.tsx
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const homecomingEvents = [
  {
    id: 1,
    year: '2024',
    theme: 'A Nostalgic Journey Back',
    date: 'December 20-22, 2024',
    description:
      'Relive cherished memories and reconnect with old friends at our annual Homecoming gala. Expect a weekend full of fun activities, networking opportunities, and a grand dinner.',
    imageUrl: 'https://picsum.photos/seed/homecoming2024/800/500',
    dataAiHint: 'alumni gathering celebration',
    highlights: [
      'Campus Tours & Department Visits',
      'Alumni Achievement Awards',
      'Cultural Evening & Performances',
      'Gala Dinner & DJ Night',
    ],
  },
  {
    id: 2,
    year: '2023 Recap',
    theme: 'Celebrating Our Roots',
    date: 'December 15-17, 2023',
    description:
      'A look back at last year\'s successful Homecoming event. We celebrated our shared history and the bright future of our alumni community.',
    imageUrl: 'https://picsum.photos/seed/homecoming2023/800/500',
    dataAiHint: 'event recap party',
    highlights: [
      'Keynote by Distinguished Alumnus',
      'Interactive Workshops',
      'Sports Meet & Alumni Matches',
      'Bonfire & Storytelling Session',
    ],
  },
];

export default function HomecomingPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">AlmaConnect Homecoming</h1>
        <p className="text-lg text-muted-foreground">
          Join us for our annual tradition of celebrating our alumni and their enduring connection to the institution.
        </p>
      </header>

      <div className="space-y-16">
        {homecomingEvents.map((event) => (
          <Card key={event.id} className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="md:flex">
              <div className="md:w-1/2 relative h-64 md:h-auto">
                <Image
                  src={event.imageUrl}
                  alt={`${event.theme} - Homecoming ${event.year}`}
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint={event.dataAiHint}
                />
              </div>
              <div className="md:w-1/2 p-6 md:p-8">
                <CardHeader className="p-0 mb-4">
                  <CardTitle className="text-2xl md:text-3xl text-primary">{event.theme}</CardTitle>
                  <CardDescription className="text-md text-accent font-semibold">
                    Homecoming {event.year} | {event.date}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-foreground mb-6">{event.description}</p>
                  {event.highlights && event.highlights.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-secondary-foreground mb-2">Event Highlights:</h3>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        {event.highlights.map((highlight, index) => (
                          <li key={index}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {event.year === '2024' && (
                    <Button size="lg" className="w-full md:w-auto">
                      Register for Homecoming {event.year}
                    </Button>
                  )}
                   {event.year !== '2024' && (
                    <Button variant="outline" size="lg" className="w-full md:w-auto">
                      View {event.year} Gallery
                    </Button>
                  )}
                </CardContent>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <section className="mt-16 py-12 bg-muted rounded-lg text-center">
        <h2 className="text-3xl font-bold text-primary mb-6">Stay Connected</h2>
        <p className="text-lg text-foreground max-w-2xl mx-auto mb-8">
          Don&apos;t miss out on future events and updates. Join our alumni network to stay in touch, receive newsletters, and explore opportunities.
        </p>
        <div className="space-x-4">
          <Button size="lg" variant="secondary">Join Alumni Network</Button>
          <Button size="lg" variant="outline">Contact Us</Button>
        </div>
      </section>
    </div>
  );
}
