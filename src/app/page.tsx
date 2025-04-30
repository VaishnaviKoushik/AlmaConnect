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
    'Vaishnavi - (123) 456-7890 | Prakruthi - (987) 654-3210'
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
    '/wep.jfif', // Assuming this image exists in the public folder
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
                      <div className="text-center p-4 bg-black bg-opacity-50 rounded-lg">
                        <h3 className="text-xl font-semibold text-primary mb-2">
                          {section.title}
                        </h3>
                        <h4 className="text-lg text-secondary mb-2">
                          {section.subtitle}
                        </h4>
                        <p className="text-accent">{section.description}</p>
                      </div>
                    ) : (
                      <div className="text-center p-4 bg-black bg-opacity-50 rounded-lg">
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

// Added CSS for expanded/shrink effect
const styles = `
.expanded {
  flex-grow: 2; /* Expand more */
}
.shrink {
  flex-grow: 1; /* Shrink less */
}
`;

// Inject styles into the head (can be done differently in Next.js, e.g., global CSS or styled-jsx)
if (typeof window !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.type = 'text/css';
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}
