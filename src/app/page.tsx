'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from '@/components/ui/navigation-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { useState } from 'react';


export default function Home() {
  const [bannerImage, setBannerImage] = useState("https://picsum.photos/1200/300"); // Default banner image
  const [bannerTitle, setBannerTitle] = useState("Grand Reunion of the Batches of 1975 | 1985 | 2000"); // Default title
  const [eventDate, setEventDate] = useState("3rd to 5th Jan 2025"); // Default event date

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-secondary py-4 shadow-md">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Image
            src="https://picsum.photos/50/50" // Replace with institution logo URL
            alt="Institution Logo"
            width={50}
            height={50}
            className="rounded-full"
          />
          <div className="hidden md:flex items-center gap-4">
            <Button variant="link" size="sm">Home</Button>
            <Button variant="link" size="sm">Events</Button>
            <Button variant="link" size="sm">Initiatives</Button>
            <Button variant="link" size="sm">Publications</Button>
            <Button variant="link" size="sm">Sponsors</Button>
          </div>
          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <div className="grid gap-4 py-4">
                  <Button variant="ghost" className="justify-start">
                    Home
                  </Button>
                  <Button variant="ghost" className="justify-start">
                    Events
                  </Button>
                  <Button variant="ghost" className="justify-start">
                    Initiatives
                  </Button>
                  <Button variant="ghost" className="justify-start">
                    Publications
                  </Button>
                  <Button variant="ghost" className="justify-start">
                    Sponsors
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto py-12 flex-grow">
        {/* Grand Reunion Banner */}
        <section className="text-center mb-16">
          <div className="relative">
            <Image
              src={bannerImage}
              alt="Grand Reunion Banner"
              width={1200}
              height={300}
              className="w-full rounded-lg object-cover shadow-lg"
            />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <h1 className="text-4xl font-bold text-primary mb-2">
                {bannerTitle}
              </h1>
              <p className="text-xl text-accent">
                <strong className="font-extrabold">{eventDate}</strong>
              </p>
            </div>
          </div>
          <div className="mt-4">
            <Image
              src="https://picsum.photos/100/100" // Replace with Alumni Meet emblem URL
              alt="Annual Alumni Meet Emblem"
              width={100}
              height={100}
              className="inline-block"
            />
          </div>
        </section>

        {/* Clock Motifs & Castle Silhouettes (Example - add more as needed) */}
        <div className="flex justify-around items-center text-accent">
          {/* You'll likely need to use inline SVGs for these decorative elements as lucide doesn't have these */}
          <span>Old Clock Icon</span>
          <span>Castle Silhouette</span>
          <span>Sparkling Stars</span>
        </div>

        {/* More Content can go here, e.g., short intro blurb about the event */}
      </main>

      {/* Footer */}
      <footer className="bg-secondary py-6 text-center">
        <p>
          Point of Contact: John Doe - (123) 456-7890 | Jane Smith - (987) 654-3210
        </p>
      </footer>
    </div>
  );
}
