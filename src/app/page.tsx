'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Input } from "@/components/ui/input"


export default function Home() {
  const [bannerImage, setBannerImage] = useState("https://picsum.photos/1200/300");
  const [bannerTitle, setBannerTitle] = useState("Inspiring Generations");
  const [eventDate, setEventDate] = useState("Save the Date!");

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-secondary py-4 shadow-md">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <span className="text-xl font-bold text-primary">AlmaConnect</span>
          <div className="hidden md:flex items-center gap-4">
            <Button variant="link" size="sm">Home</Button>
            <Button variant="link" size="sm">Events</Button>
            <Button variant="link" size="sm">Initiatives</Button>
            <Button variant="link" size="sm">Publications</Button>
            <Button variant="link" size="sm">Sponsors</Button>
          </div>
          {/* Mobile Navigation (Placeholder) */}
          <div className="md:hidden">
            {/* Add mobile navigation later */}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto py-12 flex-grow">
        {/* Banner Section */}
        <section className="text-center mb-16">
          <div className="relative">
            <Image
              src={bannerImage}
              alt="Event Banner"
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
          {/* Image Upload Section */}
          <div className="mt-4">
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files) {
                  const file = e.target.files[0];
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    setBannerImage(reader.result as string);
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
          </div>
        </section>

        {/* Decorative Elements (Clocks, Castle, Stars) */}
        <div className="flex justify-around items-center text-accent">
          <span>Clock Icon</span>
          <span>Castle Silhouette</span>
          <span>Stars</span>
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

