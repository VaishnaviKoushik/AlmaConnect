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

// Import the image
// import slide2 from '../public/download (1).jfif';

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
    'data:image/jpeg;base64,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'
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

