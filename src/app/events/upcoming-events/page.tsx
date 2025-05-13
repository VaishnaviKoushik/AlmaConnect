// src/app/events/upcoming-events/page.tsx
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

const upcomingEventsData = [
  {
    id: 1,
    title: 'Future Leaders Workshop',
    date: 'August 25, 2025',
    time: '10:00 AM - 4:00 PM',
    location: 'Online via Zoom',
    description:
      'An interactive workshop designed to equip young alumni and senior students with essential leadership skills for the modern workplace. Features guest speakers and breakout sessions.',
    imageUrl: 'https://picsum.photos/seed/futureleaders/800/500',
    dataAiHint: 'workshop leadership online',
    category: 'Workshop',
  },
  {
    id: 2,
    title: 'Alumni Sports Day & Family Fun Fair',
    date: 'September 15, 2025',
    time: '9:00 AM - 5:00 PM',
    location: 'University Sports Complex',
    description:
      'A day of friendly competition and family fun! Alumni teams will compete in various sports, alongside activities and games for all ages. Food stalls and entertainment throughout the day.',
    imageUrl: 'https://picsum.photos/seed/sportsday/800/500',
    dataAiHint: 'sports family fun',
    category: 'Social & Networking',
  },
  {
    id: 3,
    title: 'Global Alumni Meet - Dubai Chapter',
    date: 'October 10-12, 2025',
    time: 'Full Day Events',
    location: 'Grand Hyatt, Dubai, UAE',
    description:
      'Our esteemed Dubai chapter hosts a grand international alumni meet. An opportunity to network with alumni from across the globe, attend insightful talks, and experience Dubai.',
    imageUrl: 'https://picsum.photos/seed/dubaiomeet/800/500',
    dataAiHint: 'global conference dubai',
    category: 'Networking & Conference',
  },
   {
    id: 4,
    title: 'Annual Charity Gala Dinner',
    date: 'November 20, 2025',
    time: '7:00 PM Onwards',
    location: 'The Grand Ballroom, City Center',
    description:
      'Join us for an elegant evening to support our alma mater\'s scholarship fund. Includes a gourmet dinner, live auction, and performances by renowned artists.',
    imageUrl: 'https://picsum.photos/seed/charitygala/800/500',
    dataAiHint: 'gala dinner charity',
    category: 'Charity & Fundraising',
  },
];

export default function UpcomingEventsPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">Upcoming Alumni Events</h1>
        <p className="text-lg text-muted-foreground">
          Mark your calendars! Exciting events designed to bring our alumni community together.
        </p>
      </header>

      <div className="space-y-12">
        {upcomingEventsData.map((event) => (
          <Card key={event.id} className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="md:flex">
              <div className="md:w-1/3 relative h-56 md:h-auto">
                <Image
                  src={event.imageUrl}
                  alt={event.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint={event.dataAiHint}
                />
              </div>
              <div className="md:w-2/3 p-6 md:p-8">
                <CardHeader className="p-0 mb-3">
                  <p className="text-sm text-accent font-semibold mb-1">{event.category.toUpperCase()}</p>
                  <CardTitle className="text-2xl md:text-3xl text-primary">{event.title}</CardTitle>
                  <CardDescription className="text-md text-muted-foreground font-medium">
                    {event.date} | {event.time}
                  </CardDescription>
                  <CardDescription className="text-sm text-muted-foreground italic">
                    {event.location}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-foreground mb-6">{event.description}</p>
                  <Button size="lg" className="w-full sm:w-auto">
                    Learn More & Register
                  </Button>
                </CardContent>
              </div>
            </div>
          </Card>
        ))}
      </div>

       <section className="mt-16 py-12 bg-muted rounded-lg text-center">
        <h2 className="text-3xl font-bold text-primary mb-6">Host an Event!</h2>
        <p className="text-lg text-foreground max-w-2xl mx-auto mb-8">
          Have an idea for an alumni event in your city or for your batch? We encourage alumni to take initiative and organize meetups.
          Let us know your plans, and we can help promote it!
        </p>
        <Button size="lg" variant="secondary">Propose an Event</Button>
      </section>
    </div>
  );
}
