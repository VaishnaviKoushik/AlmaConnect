// src/app/publications/yearbook/page.tsx
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const yearbookEditions = [
  {
    id: 1,
    year: '2024 Edition',
    title: 'Chronicles of Success: Batch of 2024',
    description:
      'A beautifully curated collection of memories, achievements, and stories from the graduating batch of 2024. Relive the moments that defined your journey.',
    imageUrl: 'https://picsum.photos/seed/yearbook2024/600/800',
    dataAiHint: 'yearbook cover design',
    features: ['Student Profiles', 'Faculty Messages', 'Event Highlights', 'Photo Galleries'],
  },
  {
    id: 2,
    year: '2023 Edition',
    title: 'Legacy Forged: A Year in Review',
    description:
      'Flip through the pages of the 2023 yearbook, a testament to the vibrant campus life, academic excellence, and the bonds forged within our community.',
    imageUrl: 'https://picsum.photos/seed/yearbook2023/600/800',
    dataAiHint: 'book vintage journal',
    features: ['Departmental Achievements', 'Alumni Contributions', 'Sports Victories', 'Cultural Festivities'],
  },
];

export default function YearbookPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">Alumni Yearbooks</h1>
        <p className="text-lg text-muted-foreground">
          A treasure trove of memories, celebrating the journey of our students and alumni through the years.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {yearbookEditions.map((edition) => (
          <Card key={edition.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="relative w-full h-96 md:h-[500px]">
              <Image
                src={edition.imageUrl}
                alt={`${edition.title} - Yearbook ${edition.year}`}
                fill
                style={{ objectFit: 'cover' }}
                className="transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={edition.dataAiHint}
              />
            </div>
            <CardHeader className="pb-3">
              <CardTitle className="text-2xl text-primary">{edition.title}</CardTitle>
              <CardDescription className="text-md text-accent font-semibold">{edition.year}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-between">
              <div>
                <p className="text-foreground mb-4">{edition.description}</p>
                {edition.features && edition.features.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-md font-semibold text-secondary-foreground mb-2">Includes:</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      {edition.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <Button size="lg" className="w-full mt-4">
                View {edition.year}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="mt-16 py-12 bg-muted rounded-lg text-center">
        <h2 className="text-3xl font-bold text-primary mb-6">Contribute to Future Yearbooks</h2>
        <p className="text-lg text-foreground max-w-2xl mx-auto mb-8">
          Share your stories, photos, and achievements to be featured in upcoming editions. Help us capture the essence of our alumni community.
        </p>
        <Button size="lg" variant="secondary">Submit Your Story</Button>
      </section>
    </div>
  );
}
