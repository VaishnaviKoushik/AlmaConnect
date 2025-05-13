// src/components/header.tsx
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Header() {
  return (
    <nav className="bg-white py-4 shadow-md sticky top-0 z-50"> {/* Made header sticky */}
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" passHref>
          <span className="text-xl font-bold text-black cursor-pointer">AlmaConnect</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/" passHref>
            <Button variant="link" size="lg" className="text-black text-lg">
              Home
            </Button>
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="link"
                size="lg"
                className="text-black text-lg"
                aria-haspopup="menu"
                aria-expanded="false"
              >
                Events
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="absolute z-10 mt-2 w-48 bg-white rounded-md shadow-lg overflow-hidden ring-1 ring-black ring-opacity-5">
              <Link href="/events/alumni-talks" passHref>
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block cursor-pointer">
                  Alumni Talks
                </DropdownMenuItem>
              </Link>
              <Link href="/events/homecoming" passHref>
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block cursor-pointer">
                  Homecoming
                </DropdownMenuItem>
              </Link>
              <Link href="/events/student-alumni-meet" passHref>
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block cursor-pointer">
                  Student Alumni Meet
                </DropdownMenuItem>
              </Link>
              <Link href="/events/upcoming-events" passHref>
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block cursor-pointer">
                  Upcoming Events
                </DropdownMenuItem>
              </Link>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="link"
                size="lg"
                className="text-black text-lg"
                aria-haspopup="menu"
                aria-expanded="false"
              >
                Initiatives
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="absolute z-10 mt-2 w-48 bg-white rounded-md shadow-lg overflow-hidden ring-1 ring-black ring-opacity-5">
              <Link href="/initiatives/career-guidance" passHref>
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block cursor-pointer">
                  Career Guidance
                </DropdownMenuItem>
              </Link>
               <Link href="/initiatives/mentor-mentee" passHref>
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block cursor-pointer">
                  Mentor-Mentee
                </DropdownMenuItem>
               </Link>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="link"
                size="lg"
                className="text-black text-lg"
                aria-haspopup="menu"
                aria-expanded="false"
              >
                Publications
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="absolute z-10 mt-2 w-48 bg-white rounded-md shadow-lg overflow-hidden ring-1 ring-black ring-opacity-5">
              <Link href="/publications/yearbook" passHref>
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block cursor-pointer">
                  Yearbook
                </DropdownMenuItem>
              </Link>
              <Link href="/gallery" passHref>
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block cursor-pointer">
                  Gallery
                </DropdownMenuItem>
              </Link>
            </DropdownMenuContent>
          </DropdownMenu>
          {/* Removed Sponsors button and added Log In button */}
          <Button variant="destructive" size="sm" className="text-lg">
            Log In
          </Button>
        </div>
      </div>
    </nav>
  );
}
