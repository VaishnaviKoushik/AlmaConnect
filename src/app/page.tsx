'use client';

import Image from 'next/image';
import {Button} from '@/components/ui/button';
import {useState} from 'react';
import {Input} from '@/components/ui/input';
import {Clock, Castle, Star} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Home() {
  const [bannerImage, setBannerImage] = useState('https://picsum.photos/1200/300');
  const [bannerTitle, setBannerTitle] = useState('Inspiring Generations');
  const [eventDate, setEventDate] = useState('3rd to 5th Jan 2025');
  const [contactInfo, setContactInfo] =
    useState('John Doe - (123) 456-7890 | Jane Smith - (987) 654-3210');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-white py-4 shadow-md">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <span className="text-xl font-bold text-black">AlmaConnect</span>
          <div className="hidden md:flex items-center gap-4">
            <Button variant="link" size="sm" className="text-black">
              Home
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="link" size="sm" className="text-black" aria-haspopup="menu" aria-expanded="false">
                  Events
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="absolute z-10  bg-white rounded-md shadow-lg overflow-hidden">
                <DropdownMenuItem className="text-black">Alumni Talks</DropdownMenuItem>
                <DropdownMenuItem className="text-black">Homecoming</DropdownMenuItem>
                <DropdownMenuItem className="text-black">Student Alumni Meet</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="link" size="sm" className="text-black" aria-haspopup="menu" aria-expanded="false">
                  Initiatives
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="absolute z-10  bg-white rounded-md shadow-lg overflow-hidden">
                <DropdownMenuItem className="text-black">Career Guidance</DropdownMenuItem>
                <DropdownMenuItem className="text-black">Mentor-Mentee</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="link" size="sm" className="text-black" aria-haspopup="menu" aria-expanded="false">
                  Publications
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="absolute z-10  bg-white rounded-md shadow-lg overflow-hidden">
                <DropdownMenuItem className="text-black">Yearbook</DropdownMenuItem>
                <DropdownMenuItem className="text-black">Gallery</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="link" size="sm" className="text-black">
              Sponsors
            </Button>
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
              <h1 className="text-4xl font-bold text-primary mb-2">{bannerTitle}</h1>
              <p className="text-xl text-accent">
                <strong className="font-extrabold">{eventDate}</strong>
              </p>
            </div>
          </div>
          {/* Image and Text Input Section */}
          <div className="mt-4 flex flex-col md:flex-row justify-center items-center gap-4">
            <div>
              <Input
                type="file"
                accept="image/*"
                onChange={e => {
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
            <div>
              <Input
                type="text"
                placeholder="Banner Title"
                value={bannerTitle}
                onChange={e => setBannerTitle(e.target.value)}
              />
            </div>
            <div>
              <Input
                type="text"
                placeholder="Event Date"
                value={eventDate}
                onChange={e => setEventDate(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* Decorative Elements (Clocks, Castle, Stars) */}
        <div className="flex justify-around items-center text-accent">
          <Clock />
          <Castle />
          <Star />
        </div>

        {/* More Content can go here, e.g., short intro blurb about the event */}
      </main>

      {/* Footer */}
      <footer className="bg-secondary py-6 text-center">
        <p>{contactInfo}</p>
      </footer>
    </div>
  );
}
