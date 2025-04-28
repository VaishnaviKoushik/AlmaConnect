'use client';

import Image from 'next/image';
import {Button} from '@/components/ui/button';
import {useState} from 'react';
import {Clock, Castle, Star} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
//import banner from '../public/alumnimeet.jpg';

export default function Home() {
  const [bannerImage, setBannerImage] = useState(
    'https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img,w_1922,h_779/https://mite.ac.in/wp-content/uploads/2019/09/mite-home-slider-1.jpg'
    //'https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img,w_1922,h_779/https://mite.ac.in/wp-content/uploads/2019/09/mite-home-slider-1.jpg'
  );
  const [bannerTitle, setBannerTitle] = useState('Inspiring Generations');
  const [eventDate, setEventDate] = useState('3rd to 5th Jan 2025');
  const [contactInfo, setContactInfo] =
    useState('John Doe - (123) 456-7890 | Jane Smith - (987) 654-3210');
  const [aboutUsContent, setAboutUsContent] = useState(
    'Connect. Reminisce. Celebrate. Join us for a memorable alumni gathering!'
  );

  const [hoveredSection, setHoveredSection] = useState(null);

  const contentSections = [
    {
      id: 'alumni',
      title: 'What We Do',
      subtitle: 'For Alumni',
      description:
        'Reconnect and network with fellow alumni. Explore opportunities for mentorship, collaboration, and lifelong learning.',
    },
    {
      id: 'institute',
      title: 'What We Do',
      subtitle: 'For Institute',
      description:
        'Support our institution through development programs and initiatives that enhance our domestic and international stature.',
    },
    {
      id: 'students',
      title: 'What We Do',
      subtitle: 'For Students',
      description:
        'Engage with current students through mentorship, career guidance, and collaborative projects, shaping future leaders.',
    },
  ];

  const [thirdFrameImage, setThirdFrameImage] = useState(
    'https://via.placeholder.com/1200x400/808080/000000?text=Third+Frame+Image'
  );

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
              <DropdownMenuContent className="absolute z-10  bg-white rounded-md shadow-lg overflow-hidden">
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
              <DropdownMenuContent className="absolute z-10  bg-white rounded-md shadow-lg overflow-hidden">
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
              <DropdownMenuContent className="absolute z-10  bg-white rounded-md shadow-lg overflow-hidden">
                <DropdownMenuItem className="text-black">
                  Yearbook
                </DropdownMenuItem>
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
        {/* Banner Section */}
        <section className="text-center mb-16">
          <div className="relative">
            <Image
              src={bannerImage}
              alt="MITE banner"
              width={1200}
              height={300}
              className="w-full rounded-lg object-cover shadow-lg"
            />
          </div>
          {/* About Us Section */}
          <section className="mt-8 text-center">
            <h2 className="text-3xl font-semibold text-primary mb-4">
              About Us
            </h2>
            <p className="text-lg text-accent">{aboutUsContent}</p>
          </section>
          {/* Interactive Image Section */}
          <section className="mt-8">
            <div className="relative">
              <Image
                src="https://i.ibb.co/svmHLTC/Whats-App-Image-2024-07-02-at-12-15-34-PM.jpg"
                alt="What We Do"
                width={1200}
                height={400}
                className="w-full rounded-lg object-cover shadow-lg"
                style={{objectPosition: 'top'}}
              />
              <div className="absolute inset-0 flex">
                <div
                  className="w-1/3 h-full"
                  onMouseEnter={() => setHoveredSection('alumni')}
                  onMouseLeave={() => setHoveredSection(null)}
                />
                <div
                  className="w-1/3 h-full"
                  onMouseEnter={() => setHoveredSection('institute')}
                  onMouseLeave={() => setHoveredSection(null)}
                />
                <div
                  className="w-1/3 h-full"
                  onMouseEnter={() => setHoveredSection('students')}
                  onMouseLeave={() => setHoveredSection(null)}
                />
              </div>
            </div>

            {/* Display content based on hovered section */}
            {hoveredSection && (
              <div className="mt-4 p-4 rounded-lg shadow-md text-center">
                <h3 className="text-xl font-semibold text-primary mb-2">
                  {contentSections.find(section => section.id === hoveredSection)
                    ?.title}
                </h3>
                <h4 className="text-lg text-secondary mb-2">
                  {contentSections.find(section => section.id === hoveredSection)
                    ?.subtitle}
                </h4>
                <p className="text-accent">
                  {contentSections.find(section => section.id === hoveredSection)
                    ?.description}
                </p>
              </div>
            )}
          </section>
          <section className="mt-8">
            <div className="relative">
              <Image
                src={thirdFrameImage}
                alt="Third Frame"
                width={1200}
                height={400}
                className="w-full rounded-lg object-cover shadow-lg"
                style={{objectPosition: 'top', filter: 'grayscale(100%)'}}
              />
            </div>
          </section>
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
