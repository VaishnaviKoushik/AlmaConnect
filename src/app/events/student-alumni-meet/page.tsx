// src/app/events/student-alumni-meet/page.tsx
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const meetups = [
  {
    id: 1,
    title: 'Annual Student-Alumni Networking Dinner',
    date: 'March 25, 2025',
    time: '7:00 PM - 9:00 PM',
    location: 'University Grand Hall',
    description:
      'An evening dedicated to fostering connections between current students and our esteemed alumni. Share experiences, gain insights, and build your professional network.',
    imageUrl: 'https://picsum.photos/seed/sam2025/800/500',
    dataAiHint: 'networking dinner students alumni',
    activities: [
      'Keynote by Industry Leading Alumnus',
      'Round-table discussions with alumni from various fields',
      'Speed Networking Sessions',
      'Buffet Dinner and Refreshments',
    ],
  },
  {
    id: 2,
    title: 'Tech Innovators Meetup: Students & Alumni',
    date: 'April 10, 2025',
    time: '2:00 PM - 5:00 PM',
    location: 'Innovation Hub, Tech Park',
    description:
      'A specialized meetup for students and alumni in the technology sector. Discuss emerging trends, project collaborations, and career opportunities in tech.',
    imageUrl: 'https://picsum.photos/seed/techmeetup/800/500',
    dataAiHint: 'technology meetup innovation',
    activities: [
      'Panel Discussion on Future of Tech',
      'Startup Pitches by Students (Feedback from Alumni)',
      'Breakout sessions on AI, Cybersecurity, and Web3',
      'Networking High Tea',
    ],
  },
];

export default function StudentAlumniMeetPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">Student-Alumni Meet</h1>
        <p className="text-lg text-muted-foreground">
          Bridging the gap between current students and experienced alumni for mutual growth and learning.
        </p>
      </header>

      <div className="space-y-16">
        {meetups.map((meetup) => (
          <Card key={meetup.id} className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="md:flex">
              <div className="md:w-2/5 relative h-64 md:h-auto">
                <Image
                  src={meetup.imageUrl}
                  alt={meetup.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint={meetup.dataAiHint}
                />
              </div>
              <div className="md:w-3/5 p-6 md:p-8">
                <CardHeader className="p-0 mb-4">
                  <CardTitle className="text-2xl md:text-3xl text-primary">{meetup.title}</CardTitle>
                  <CardDescription className="text-md text-accent font-semibold">
                    {meetup.date} | {meetup.time} | {meetup.location}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-foreground mb-6">{meetup.description}</p>
                  {meetup.activities && meetup.activities.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-secondary-foreground mb-2">Activities Include:</h3>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        {meetup.activities.map((activity, index) => (
                          <li key={index}>{activity}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <Button size="lg" className="w-full md:w-auto">
                    Register for this Meetup
                  </Button>
                </CardContent>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <section className="mt-16 py-12 bg-muted rounded-lg text-center">
        <h2 className="text-3xl font-bold text-primary mb-6">Why Attend?</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 text-foreground">
          <div>
            <h3 className="text-xl font-semibold text-secondary-foreground mb-2">Networking</h3>
            <p>Connect with professionals and peers in your field of interest.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-secondary-foreground mb-2">Mentorship</h3>
            <p>Find potential mentors or offer guidance to current students.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-secondary-foreground mb-2">Career Insights</h3>
            <p>Gain valuable advice on career paths and industry trends.</p>
          </div>
        </div>
        <Button size="lg" variant="secondary" className="mt-10">
          Explore More Opportunities
        </Button>
      </section>
    </div>
  );
}
