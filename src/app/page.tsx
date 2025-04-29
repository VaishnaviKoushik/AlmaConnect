'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// Define the slideshow component
const Slideshow = ({ images }: { images: string[] }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative">
      <Image
        src={images[currentImageIndex]}
        alt={`Slide ${currentImageIndex + 1}`}
        width={1200}
        height={400}
        className="w-full h-auto rounded-lg shadow-lg object-cover"
        style={{ transition: 'opacity 0.5s ease-in-out' }}
        key={currentImageIndex}
      />
    </div>
  );
};

export default function Home() {
  const [contactInfo, setContactInfo] = useState(
    'John Doe - (123) 456-7890 | Jane Smith - (987) 654-3210'
  );
  const [aboutUsContent, setAboutUsContent] = useState(
    'Connect. Reminisce. Celebrate. Join us for a memorable alumni gathering!'
  );

  const [hoveredSection, setHoveredSection] = useState<string | null>(null);

  const contentSections = [
    {
      id: 'faculty',
      title: 'What We Do',
      subtitle: 'For Alumni',
      description:
        'Reconnect and network with fellow alumni. Explore opportunities for mentorship, collaboration, and lifelong learning.',
      imageUrl: '/faculty.jfif',
    },
    {
      id: 'institute',
      title: 'What We Do',
      subtitle: 'For Institute',
      description:
        'Support our institution through development programs and initiatives that enhance our domestic and international stature.',
      imageUrl: '/clg.jfi',
    },
    {
      id: 'alumni',
      title: 'What We Do',
      subtitle: 'For Students',
      description:
        'Support our institution through development programs and initiatives that enhance our domestic and international stature.',
      imageUrl: '/alumni.jpg',
    },
  ];

  const slideshowImages = [
    'https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img/https://mite.ac.in/wp-content/uploads/2019/09/mite-home-slider-1.jpg',
    'data:image/jpeg;base64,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',
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-white py-4 shadow-md">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <span className="text-xl font-bold text-black">AlmaConnect</span>
          <div className="flex items-center gap-4">
            <Button variant="link" size="sm" className="text-black">
              Home
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="link"
                  size="sm"
                  className="text-black"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  Events
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="absolute z-10 bg-white rounded-md shadow-lg overflow-hidden">
                <DropdownMenuItem className="text-black">
                  Alumni Talks
                </DropdownMenuItem>
                <DropdownMenuItem className="text-black">
                  Homecoming
                </DropdownMenuItem>
                <DropdownMenuItem className="text-black">
                  Student Alumni Meet
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="link"
                  size="sm"
                  className="text-black"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  Initiatives
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="absolute z-10 bg-white rounded-md shadow-lg overflow-hidden">
                <DropdownMenuItem className="text-black">
                  Career Guidance
                </DropdownMenuItem>
                <DropdownMenuItem className="text-black">
                  Mentor-Mentee
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="link"
                  size="sm"
                  className="text-black"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  Publications
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="absolute z-10 bg-white rounded-md shadow-lg overflow-hidden">
                <DropdownMenuItem className="text-black">Yearbook</DropdownMenuItem>
                <DropdownMenuItem className="text-black">Gallery</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="link" size="sm" className="text-black">
              Sponsors
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto py-12 flex-grow">
        {/* Slideshow */}
        <section className="mt-8">
          <Slideshow images={slideshowImages} />
        </section>

        {/* About Us Section */}
        <section className="mt-8 text-center">
          <h2 className="text-3xl font-semibold text-primary mb-4">About Us</h2>
          <p className="text-lg text-accent">{aboutUsContent}</p>
        </section>

        {/* Interactive Image Section */}
        <section className="mt-8">
          <div className="relative">
            <div className="relative flex">
              <div className="absolute inset-0 flex">
                <div
                  className="w-1/2 h-full"
                  onMouseEnter={() => setHoveredSection('alumni')}
                  onMouseLeave={() => setHoveredSection(null)}
                />
                <div
                  className="w-1/2 h-full"
                  onMouseEnter={() => setHoveredSection('institute')}
                  onMouseLeave={() => setHoveredSection(null)}
                />
              </div>
              {contentSections.map((section) => (
                <div
                  key={section.id}
                  className={`w-1/2 relative transition-all duration-300 overflow-hidden ${
                    hoveredSection === section.id ? 'expanded' : 'shrink'
                  }`}
                >
                  <Image
                    src={section.imageUrl}
                    alt={section.title}
                    width={1200}
                    height={400}
                    className="w-full h-full object-cover rounded-lg shadow-lg"
                    style={{
                      filter: hoveredSection === section.id ? 'none' : 'grayscale(100%)',
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    {hoveredSection === section.id ? (
                      <div className="text-center">
                        <h3 className="text-xl font-semibold text-primary mb-2">
                          {section.title}
                        </h3>
                        <h4 className="text-lg text-secondary mb-2">
                          {section.subtitle}
                        </h4>
                        <p className="text-accent">{section.description}</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <h3 className="text-xl font-semibold text-white mb-2">
                          {section.title}
                        </h3>
                        <h4 className="text-lg text-gray-300 mb-2">
                          {section.subtitle}
                        </h4>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-secondary py-6 text-center">
        <p>{contactInfo}</p>
      </footer>
    </div>
  );
}
