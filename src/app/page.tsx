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
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(timer); // Cleanup timer on component unmount
  }, [images.length]);

  // Ensure images array is not empty before rendering
  if (!images || images.length === 0) {
    return <div>Loading images...</div>; // Or some placeholder
  }

  return (
    <div className="relative w-full h-96 overflow-hidden rounded-lg shadow-lg"> {/* Added fixed height */}
      {images.map((src, index) => (
        <Image
          key={src} // Use image src as key if unique, or index
          src={src}
          alt={`Slide ${index + 1}`}
          fill // Use fill to cover the container
          style={{ objectFit: 'cover' }} // Ensure image covers the area
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
          priority={index === 0} // Prioritize loading the first image
        />
      ))}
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
      id: 'alumni', // Changed ID to match hover logic
      title: 'What We Do',
      subtitle: 'For Alumni',
      description:
        'Reconnect and network with fellow alumni. Explore opportunities for mentorship, collaboration, and lifelong learning.',
      imageUrl: '/faculty.jfif', // Ensure this image exists in /public
    },
    {
      id: 'institute', // Changed ID to match hover logic
      title: 'What We Do',
      subtitle: 'For Institute',
      description:
        'Support our institution through development programs and initiatives that enhance our domestic and international stature.',
      imageUrl: '/clg.jfif', // Corrected extension, ensure this image exists in /public
    },
     {
      id: 'students', // Ensure this ID is unique and handled if needed
      title: 'What We Do',
      subtitle: 'For Students',
      description:
        'Engage with current students through various programs, offering guidance and support for their future careers.',
      imageUrl: '/alumni.jpg', // Ensure this image exists in /public
    },
  ];

  // Use paths relative to the /public folder for images stored there.
  // The first image remains an external URL.
  const slideshowImages = [
    'https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img/https://mite.ac.in/wp-content/uploads/2019/09/mite-home-slider-1.jpg',
    '/wep.jfif', // Assumes wep.jfif is now in the public folder
    '/download.jfif', // Assumes download.jfif is in the public folder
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
              <DropdownMenuContent className="absolute z-10 mt-2 w-48 bg-white rounded-md shadow-lg overflow-hidden ring-1 ring-black ring-opacity-5">
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block">
                  Alumni Talks
                </DropdownMenuItem>
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block">
                  Homecoming
                </DropdownMenuItem>
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block">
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
              <DropdownMenuContent className="absolute z-10 mt-2 w-48 bg-white rounded-md shadow-lg overflow-hidden ring-1 ring-black ring-opacity-5">
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block">
                  Career Guidance
                </DropdownMenuItem>
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block">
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
              <DropdownMenuContent className="absolute z-10 mt-2 w-48 bg-white rounded-md shadow-lg overflow-hidden ring-1 ring-black ring-opacity-5">
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block">Yearbook</DropdownMenuItem>
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block">Gallery</DropdownMenuItem>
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
        {/* Slideshow Section */}
        <section className="mb-12"> {/* Added margin-bottom */}
          <Slideshow images={slideshowImages} />
        </section>

        {/* About Us Section */}
        <section className="my-8 text-center"> {/* Added vertical margin */}
          <h2 className="text-3xl font-semibold text-primary mb-4">About Us</h2>
          <p className="text-lg text-foreground max-w-3xl mx-auto">{aboutUsContent}</p> {/* Changed color, added max-width */}
        </section>

        {/* Interactive Image Section */}
        <section className="mt-12"> {/* Added margin-top */}
           <h2 className="text-3xl font-semibold text-primary mb-6 text-center">What We Do</h2> {/* Section Title */}
           <div className="flex flex-row space-x-1 h-96"> {/* Use flex row and specify height */}
            {contentSections.map((section) => (
              <div
                key={section.id}
                className={`relative transition-all duration-500 ease-in-out overflow-hidden rounded-lg shadow-lg ${
                  hoveredSection ? (hoveredSection === section.id ? 'flex-grow-[3]' : 'flex-grow-[1]') : 'flex-grow-[1]'
                }`} // Dynamic flex-grow
                onMouseEnter={() => setHoveredSection(section.id)}
                onMouseLeave={() => setHoveredSection(null)}
                style={{ flexBasis: '33.33%' }} // Initial equal basis
              >
                <Image
                  src={section.imageUrl || '/placeholder.png'} // Fallback image
                  alt={section.title}
                  fill // Use fill layout
                  style={{ objectFit: 'cover' }} // Cover the div area
                  className={`absolute inset-0 w-full h-full transition-all duration-500 ease-in-out ${
                    hoveredSection === section.id ? 'filter-none scale-105' : 'filter grayscale scale-100' // Apply grayscale and scale on hover
                  }`}
                />
                <div className={`absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 p-4 transition-opacity duration-500 ${
                  hoveredSection === section.id ? 'opacity-100' : 'opacity-0' // Show text only on hover
                }`}>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {section.title}
                  </h3>
                  <h4 className="text-lg text-gray-300 mb-4">
                    {section.subtitle}
                  </h4>
                   {hoveredSection === section.id && ( // Only show description when hovered
                     <p className="text-gray-200 text-center">{section.description}</p>
                   )}
                </div>
                {/* Always visible titles when not hovered */}
                 <div className={`absolute inset-0 flex flex-col items-center justify-center p-4 transition-opacity duration-500 ${
                    hoveredSection ? 'opacity-0' : 'opacity-100' // Show only when NOT hovered
                 } pointer-events-none`}> {/* Make it non-interactive */}
                     <h3 className="text-xl font-semibold text-white mb-1 drop-shadow-md">
                         {section.title}
                     </h3>
                     <h4 className="text-lg text-gray-200 drop-shadow-md">
                         {section.subtitle}
                     </h4>
                 </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 text-center"> {/* Changed footer style */}
        <p>{contactInfo}</p>
      </footer>
    </div>
  );
}