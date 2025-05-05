
'use client';

import Image from 'next/image';
import Link from 'next/link'; // Import Link
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator'; // Import Separator
import CoverflowSlider from '@/components/coverflow-slider'; // Import the new slider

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
          data-ai-hint={index === 0 ? "university campus building" : "group students event"} // Added AI hints
        />
      ))}
    </div>
  );
};

export default function Home() {
  const [contactInfo, setContactInfo] = useState(
    'Vaishnavi - (123) 456-7890 | Prakruthi - (987) 654-3210'
  );
  const [aboutUsContent, setAboutUsContent] = useState(''); // Removed the text content

  const [hoveredSection, setHoveredSection] = useState<string | null>(null);

  const contentSections = [
    {
      id: 'faculty',
      title: 'What We Do',
      subtitle: 'For Alumni',
      description:
        'Reconnect and network with fellow alumni. Explore opportunities for mentorship, collaboration, and lifelong learning.',
      imageUrl: 'https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img/https://mite.ac.in/wp-content/uploads/2025/03/MBA_Workshop_Business_Spectrum_21_03_2025_2.jpg-scaled.jpg', // Updated image URL
    },
    {
      id: 'institute',
      title: 'What We Do',
      subtitle: 'For Institute',
      description:
        'Support our institution through development programs and initiatives that enhance our domestic and international stature.',
      imageUrl: 'https://static.toiimg.com/thumb/msid-69086156,width-1280,height-720,resizemode-4/69086156.jpg', // Updated image URL
    },
    {
      id: 'alumni',
      title: 'What We Do',
      subtitle: 'For Students',
      description:
        'Engage with current students through mentoring programs, guest lectures, and networking events to foster future success.',
      imageUrl: 'https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img,w_599,h_385/https://mite.ac.in/wp-content/uploads/2017/11/mite-about-core-1.png', // Replaced image URL
    },
  ];


  // Use paths relative to the /public folder for images stored there.
  // The first image remains an external URL.
  const slideshowImages = [
    'https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img/https://mite.ac.in/wp-content/uploads/2019/09/mite-home-slider-1.jpg',
    'https://i.ytimg.com/vi/nxstOPknOSo/maxresdefault.jpg', // Added the new image path
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-white py-4 shadow-md">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <span className="text-xl font-bold text-black">AlmaConnect</span>
          <div className="flex items-center gap-4">
             <Link href="/" passHref>
              <Button variant="link" size="sm" className="text-black">
                Home
              </Button>
             </Link>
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
                <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block">
                  Upcoming Events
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
                 <Link href="/initiatives/career-guidance" passHref>
                  <DropdownMenuItem className="text-black hover:bg-gray-100 px-4 py-2 block cursor-pointer">
                    Career Guidance
                  </DropdownMenuItem>
                 </Link>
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
        <section className="my-8 text-center"> {/* Centered About Us */}
          <h2 className="text-3xl font-semibold text-black mb-4">About Us</h2>
          <p className="text-lg text-black max-w-3xl mx-auto">{aboutUsContent}</p> {/* Added mx-auto for center align and changed text color to black */}
        </section>

        {/* Interactive Section */}
        <section className="mt-12"> {/* Added margin-top */}
           <div className="flex flex-row space-x-1 h-96"> {/* Use flex row and specify height */}
            {contentSections.map((section) => (
              <div
                key={section.id}
                className={`relative transition-all duration-500 ease-in-out overflow-hidden rounded-lg shadow-lg bg-gray-200 dark:bg-gray-700 ${ // Added background color as placeholder
                  hoveredSection ? (hoveredSection === section.id ? 'flex-grow-[3]' : 'flex-grow-[1]') : 'flex-grow-[1]'
                }`} // Dynamic flex-grow
                onMouseEnter={() => setHoveredSection(section.id)}
                onMouseLeave={() => setHoveredSection(null)}
                style={{ flexBasis: '33.33%' }} // Initial equal basis
              >
                <Image
                  src={section.imageUrl || 'https://via.placeholder.com/400x300'} // Use placeholder if URL is empty
                  alt={section.title}
                  fill // Use fill to cover the container
                  style={{ objectFit: 'cover' }} // Ensure image covers the container and crops
                  className={`transition-all duration-500 ease-in-out ${
                    hoveredSection === section.id ? 'scale-110 brightness-100' : 'grayscale scale-100 brightness-75' // Apply grayscale and zoom effect on hover
                  }`}
                  data-ai-hint="alumni event group photo" // Added AI hint for better image suggestions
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

         {/* News and Updates Section */}
        <section className="mt-12 text-center"> {/* Added text-center */}
          <h2 className="text-3xl font-semibold text-black mb-4">News and Updates</h2>
          <div className="p-4 border rounded-lg bg-background text-foreground shadow-sm">
             <CoverflowSlider /> {/* Use the coverflow slider here */}
          </div>
        </section>

        {/* Events Section */}
        <section className="mt-12">
          <h2 className="text-3xl font-semibold text-black mb-4 text-center">Events</h2> {/* Centered Events title */}
          <div className="p-4 border rounded-lg bg-background text-foreground shadow-sm min-h-[200px] space-y-4"> {/* Kept bg-background and added space-y-4 */}
            <a
              href="https://mite.ac.in/event/mite-alumni-meet-2025/"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-blue-600 hover:underline"
            >
              MITE Alumni Meet 2025
            </a>
            <Separator className="my-2" /> {/* Added separator */}
             <a
               href="https://mite.ac.in/news/technical-talks-alumni-technothon-mite-atm-series-ii-ay-2024-25/"
               target="_blank"
               rel="noopener noreferrer"
               className="block text-blue-600 hover:underline"
             >
               Technical Talks - Alumni Technothon (MITE ATM Series II)
             </a>
            <Separator className="my-2" /> {/* Added separator */}
             <div className="relative w-full h-48 mt-4"> {/* Adjust height as needed */}
              <Image
                src="https://mite.ac.in/wp-content/uploads/2025/04/Alumni_Technothon_Series_II_25-26-April_2025.jpg"
                alt="Alumni Technothon Series II Poster"
                layout="fill"
                objectFit="contain" // Use 'contain' to show the full poster without cropping
                className="rounded-md"
                data-ai-hint="event poster workshop"
              />
             </div>
             {/* No separator needed after the last item */}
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

