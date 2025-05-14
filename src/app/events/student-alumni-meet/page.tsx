// src/app/events/student-alumni-meet/page.tsx
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { CalendarDays, Clock, Users, Video as VideoIcon } from 'lucide-react';

const onlineSessions = [
  {
    id: 1,
    title: 'Alumni Talk: The Future of Tech',
    date: 'October 20, 2024',
    time: '10:00 AM IST',
    platform: 'Zoom',
    speaker: 'Dr. Anya Sharma',
    description: 'Join Dr. Sharma as she discusses emerging trends in technology and their impact on future careers.',
    imageUrl: 'https://placehold.co/600x300.png',
    dataAiHint: 'speaker online presentation'
  },
  {
    id: 2,
    title: 'Workshop: Startup Essentials for Students',
    date: 'November 5, 2024',
    time: '2:00 PM IST',
    platform: 'Google Meet',
    speaker: 'Mr. Raj Verma (Alumnus)',
    description: 'A hands-on workshop covering the basics of starting your own venture, led by successful alumnus Mr. Verma.',
    imageUrl: 'https://placehold.co/600x300.png',
    dataAiHint: 'workshop startup online'
  },
  {
    id: 3,
    title: 'Panel: Life After Graduation',
    date: 'November 18, 2024',
    time: '4:00 PM IST',
    platform: 'Microsoft Teams',
    speaker: 'Multiple Alumni Panelists',
    description: 'Hear from a diverse panel of alumni about their journeys and experiences after graduation.',
    imageUrl: 'https://placehold.co/600x300.png',
    dataAiHint: 'panel discussion online'
  },
  {
    id: 4,
    title: 'Networking Mixer: Connect & Grow',
    date: 'December 2, 2024',
    time: '6:00 PM IST',
    platform: 'Virtual Event Platform',
    speaker: 'Hosted by Alumni Association',
    description: 'An informal virtual networking event to connect students with alumni across various industries.',
    imageUrl: 'https://placehold.co/600x300.png',
    dataAiHint: 'networking virtual event'
  }
];

const galleryImages = [
  { id: 1, src: 'https://placehold.co/400x300.png', alt: 'Past event photo 1', dataAiHint: 'alumni event group' },
  { id: 2, src: 'https://placehold.co/400x300.png', alt: 'Past event photo 2', dataAiHint: 'students discussion group' },
  { id: 3, src: 'https://placehold.co/400x300.png', alt: 'Past event photo 3', dataAiHint: 'conference alumni presentation' },
  { id: 4, src: 'https://placehold.co/400x300.png', alt: 'Past event photo 4', dataAiHint: 'networking alumni students' },
  { id: 5, src: 'https://placehold.co/400x300.png', alt: 'Past event photo 5', dataAiHint: 'graduation celebration alumni' },
  { id: 6, src: 'https://placehold.co/400x300.png', alt: 'Past event photo 6', dataAiHint: 'workshop students learning' },
];

export default function StudentAlumniMeetPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">Student Alumni Meet</h1>
        <p className="text-lg text-muted-foreground">
          Connect, learn, and grow with insights from our esteemed alumni and engaging online sessions.
        </p>
      </header>

      <section id="online-sessions" className="mb-16">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Online Session Updates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {onlineSessions.map((session) => (
            <Card key={session.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative w-full h-56">
                <Image
                  src={session.imageUrl}
                  alt={session.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint={session.dataAiHint}
                />
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-xl text-primary">{session.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <CalendarDays className="mr-2 h-4 w-4 text-accent" />
                  <span>{session.date}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-2 h-4 w-4 text-accent" />
                  <span>{session.time}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <VideoIcon className="mr-2 h-4 w-4 text-accent" />
                  <span>Platform: {session.platform}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Users className="mr-2 h-4 w-4 text-accent" />
                  <span>Speaker: {session.speaker}</span>
                </div>
                <p className="text-sm text-foreground pt-2">{session.description}</p>
              </CardContent>
              <div className="p-6 pt-0">
                <Button size="sm" className="w-full">Join Session / Learn More</Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="photo-gallery" className="mb-16">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Photo Gallery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {galleryImages.map((image) => (
            <div key={image.id} className="group relative overflow-hidden rounded-lg shadow-md">
              <Image
                src={image.src}
                alt={image.alt}
                width={400}
                height={300}
                className="w-full h-auto object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
                data-ai-hint={image.dataAiHint}
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {image.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 py-12 bg-muted rounded-lg text-center">
        <h2 className="text-3xl font-bold text-primary mb-6">Get Involved!</h2>
        <p className="text-lg text-foreground max-w-2xl mx-auto mb-8">
          Interested in speaking at a future event or have ideas for student-alumni interactions? We&apos;d love to hear from you!
        </p>
        <Button size="lg" variant="secondary">Contact Us</Button>
      </section>
    </div>
  );
}
