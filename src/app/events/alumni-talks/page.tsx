// src/app/events/alumni-talks/page.tsx
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const talks = [
  {
    id: 1,
    title: 'The Future of AI in Engineering',
    speaker: 'Dr. Jane Doe (Alumni Batch 2005)',
    date: 'October 15, 2024',
    description:
      'Join Dr. Jane Doe as she discusses the evolving landscape of Artificial Intelligence and its impact on various engineering disciplines. A must-attend for aspiring engineers and tech enthusiasts.',
    imageUrl: 'https://picsum.photos/seed/talk1/600/400',
    dataAiHint: 'speaker presentation conference',
  },
  {
    id: 2,
    title: 'Entrepreneurship: From Campus to Unicorn',
    speaker: 'Mr. John Smith (Alumni Batch 2010)',
    date: 'November 5, 2024',
    description:
      'Hear from successful entrepreneur Mr. John Smith about his journey from a college startup idea to building a billion-dollar company. Insights on funding, scaling, and innovation.',
    imageUrl: 'https://picsum.photos/seed/talk2/600/400',
    dataAiHint: 'entrepreneur startup meeting',
  },
  {
    id: 3,
    title: 'Navigating the Modern Workplace',
    speaker: 'Ms. Priya Sharma (Alumni Batch 2000)',
    date: 'December 1, 2024',
    description:
      'Ms. Priya Sharma shares her experiences and advice on thriving in today\'s dynamic work environment, focusing on soft skills, adaptability, and continuous learning.',
    imageUrl: 'https://picsum.photos/seed/talk3/600/400',
    dataAiHint: 'business professional discussion',
  },
];

export default function AlumniTalksPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">Alumni Talks Series</h1>
        <p className="text-lg text-muted-foreground">
          Insightful sessions by our distinguished alumni, sharing their knowledge and experiences.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {talks.map((talk) => (
          <Card key={talk.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="relative w-full h-56">
              <Image
                src={talk.imageUrl}
                alt={talk.title}
                fill
                style={{ objectFit: 'cover' }}
                className="transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={talk.dataAiHint}
              />
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-xl text-primary">{talk.title}</CardTitle>
              <p className="text-sm text-muted-foreground font-medium">{talk.speaker}</p>
              <p className="text-xs text-accent">{talk.date}</p>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-foreground">{talk.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
