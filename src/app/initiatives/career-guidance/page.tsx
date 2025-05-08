'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, EffectCoverflow } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-coverflow';


const startersData = [
  { id: 1, imageUrl: 'https://picsum.photos/600/400?random=1', dataAiHint: 'startup office' },
  { id: 2, imageUrl: 'https://picsum.photos/600/400?random=2', dataAiHint: 'team meeting' },
  { id: 3, imageUrl: 'https://picsum.photos/600/400?random=3', dataAiHint: 'business plan' },
  { id: 4, imageUrl: 'https://picsum.photos/600/400?random=4', dataAiHint: 'coding screen' },
  { id: 5, imageUrl: 'https://picsum.photos/600/400?random=5', dataAiHint: 'product launch' },
   { id: 6, imageUrl: 'https://picsum.photos/600/400?random=6', dataAiHint: 'presentation board' },
  { id: 7, imageUrl: 'https://picsum.photos/600/400?random=7', dataAiHint: 'networking event' },
  { id: 8, imageUrl: 'https://picsum.photos/600/400?random=8', dataAiHint: 'coffee break' },
  { id: 9, imageUrl: 'https://picsum.photos/600/400?random=9', dataAiHint: 'office workspace' },
  { id: 10, imageUrl: 'https://picsum.photos/600/400?random=10', dataAiHint: 'laptop desk' },
];


const CareerGuidancePage = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const higherEducationRef = useRef<HTMLDivElement>(null);
  const startersRef = useRef<HTMLDivElement>(null);
  const jobsInternshipsRef = useRef<HTMLDivElement>(null);
  const myImpressionsRef = useRef<HTMLDivElement>(null); // Add ref for the new section

  const scrollToSection = (section: string) => {
    setActiveSection(section);
    let ref;
    switch (section) {
      case 'higherEducation':
        ref = higherEducationRef;
        break;
      case 'starters':
        ref = startersRef;
        break;
      case 'jobsInternships':
        ref = jobsInternshipsRef;
        break;
      case 'myImpressions': // Handle new section
        ref = myImpressionsRef;
        break;
      default:
        return;
    }

    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5, // Trigger when 50% of the section is visible
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target === higherEducationRef.current) {
            setActiveSection('higherEducation');
          } else if (entry.target === startersRef.current) {
            setActiveSection('starters');
          } else if (entry.target === jobsInternshipsRef.current) {
            setActiveSection('jobsInternships');
          } else if (entry.target === myImpressionsRef.current) { // Observe new section
            setActiveSection('myImpressions');
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    if (higherEducationRef.current) observer.observe(higherEducationRef.current);
    if (startersRef.current) observer.observe(startersRef.current);
    if (jobsInternshipsRef.current) observer.observe(jobsInternshipsRef.current);
    if (myImpressionsRef.current) observer.observe(myImpressionsRef.current); // Observe new section

    return () => {
      if (higherEducationRef.current) observer.unobserve(higherEducationRef.current);
      if (startersRef.current) observer.unobserve(startersRef.current);
      if (jobsInternshipsRef.current) observer.unobserve(jobsInternshipsRef.current);
      if (myImpressionsRef.current) observer.unobserve(myImpressionsRef.current); // Unobserve new section
    };
  }, []);

  useEffect(() => {
    // If a section is explicitly selected via dropdown, scroll to it
    if (activeSection) {
      let ref;
      switch (activeSection) {
        case 'higherEducation':
          ref = higherEducationRef;
          break;
        case 'starters':
          ref = startersRef;
          break;
        case 'jobsInternships':
          ref = jobsInternshipsRef;
          break;
        case 'myImpressions': // Handle new section
          ref = myImpressionsRef;
          break;
        default:
          return;
      }

      // Check if the element is already sufficiently in view to avoid unnecessary scrolls
      const rect = ref.current?.getBoundingClientRect();
      const isVisible = rect && rect.top >= 0 && rect.bottom <= window.innerHeight;

      if (!isVisible) {
        ref.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start', // Scroll to the top of the section
        });
      }
    }
  }, [activeSection]); // Rerun effect when activeSection changes

  const jobsInternshipRows = [
    [
      { title: 'Software Engineer', company: 'Tech Inc.', dataAiHint: 'software engineers' },
      { title: 'Marketing Intern', company: 'Ad Agency', dataAiHint: 'marketing internship' },
    ],
    [
      { title: 'Data Analyst', company: 'Analytics Co.', dataAiHint: 'data analysts' },
      { title: 'Web Designer', company: 'Design Studio', dataAiHint: 'web designers' },
    ],
    [
      { title: 'Project Manager', company: 'Global Corp', dataAiHint: 'project management' },
      { title: 'Research Assistant', company: 'Research Lab', dataAiHint: 'research assistants' },
    ],
  ];

  return (
    <div className="container mx-auto py-12 px-4"> {/* Added horizontal padding */}
      <div className="flex items-center justify-between mb-8"> {/* Increased bottom margin */}
         <h1 className="text-4xl font-bold"> {/* Removed underline and text color */}
            <Image
              src="https://www.cigi.org/public/uploads/content_img/3G3qOktKUNbIa3olenY3MEesXc1XHx1663074885.png"
              alt="Career Guidance"
              width={600} // Increased width
              height={150} // Adjusted height for aspect ratio
              className="object-contain" // Adjust object-fit as needed
              data-ai-hint="career guidance banner"
            />
         </h1>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Sections</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => scrollToSection('higherEducation')}>
              Higher Education
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => scrollToSection('starters')}>
              Starters
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => scrollToSection('jobsInternships')}>
              Jobs/Internships
            </DropdownMenuItem>
             <DropdownMenuItem onSelect={() => scrollToSection('myImpressions')}> {/* Add new section to dropdown */}
               My Impressions
             </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Higher Education Section */}
      <section ref={higherEducationRef} className="mb-16 scroll-mt-20"> {/* Increased bottom margin and scroll margin top */}
        <h2 className="text-3xl font-semibold mb-6 text-center">Higher Education</h2> {/* Increased font size and bottom margin */}
         <div className="p-4 text-center text-muted-foreground">
           <p>Information about pursuing higher education opportunities.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="bg-muted h-40 rounded-lg flex items-center justify-center">
                    <Image src="https://picsum.photos/300/200?random=10" alt="Higher Ed Placeholder 1" width={300} height={200} className="rounded-lg object-cover" data-ai-hint="university campus"/>
                </div>
                 <div className="bg-muted h-40 rounded-lg flex items-center justify-center">
                    <Image src="https://picsum.photos/300/200?random=11" alt="Higher Ed Placeholder 2" width={300} height={200} className="rounded-lg object-cover" data-ai-hint="graduation ceremony"/>
                </div>
                 <div className="bg-muted h-40 rounded-lg flex items-center justify-center">
                    <Image src="https://picsum.photos/300/200?random=12" alt="Higher Ed Placeholder 3" width={300} height={200} className="rounded-lg object-cover" data-ai-hint="research lab"/>
                </div>
            </div>
         </div>
      </section>

      {/* Starters Section - Carousel Slider */}
      <section ref={startersRef} className="mb-16 scroll-mt-20"> {/* Increased bottom margin and scroll margin top */}
        <h2 className="text-3xl font-semibold mb-6 text-center">Starters</h2> {/* Increased font size and bottom margin */}
         <div className="w-full px-4 py-8">
           <Swiper
             effect="coverflow"
             grabCursor={true}
             centeredSlides={true}
             loop={true}
             slidesPerView={'auto'} // Adjust based on desired look
             coverflowEffect={{
               rotate: 50,
               stretch: 0,
               depth: 100,
               modifier: 1,
               slideShadows: true,
             }}
             pagination={{ clickable: true }}
             navigation={true}
             modules={[EffectCoverflow, Pagination, Navigation]}
             className="mySwiper w-full pt-4 pb-12"
              style={{
                // @ts-ignore Provide fallback or ensure types allow custom props
                '--swiper-navigation-color': 'hsl(var(--primary))',
                '--swiper-pagination-color': 'hsl(var(--primary))',
                width: '100%', // Ensure swiper takes full width
              }}
           >
             {startersData.map((item) => (
               <SwiperSlide key={item.id} style={{ width: '300px', height: '200px' }}>
                 <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-md bg-card">
                   <Image
                     src={item.imageUrl}
                     alt={`Starter ${item.id}`}
                     fill
                     style={{ objectFit: 'cover' }}
                     loading="lazy"
                     data-ai-hint={item.dataAiHint}
                   />
                 </div>
               </SwiperSlide>
             ))}
           </Swiper>
         </div>
      </section>

      {/* Jobs/Internships Section */}
      <section ref={jobsInternshipsRef} className="mb-16 scroll-mt-20"> {/* Increased scroll margin top */}
        <h2 className="text-3xl font-semibold mb-6 text-center">Jobs/Internships</h2> {/* Increased font size and bottom margin */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6"> {/* Adjusted gap */}
          {jobsInternshipRows.flat().map((item, index) => ( // Flatten array for easier mapping
            <div key={index} className="p-4 rounded-lg shadow-md bg-card text-card-foreground hover:shadow-xl transition-shadow duration-300"> {/* Added hover effect */}
              <h3 className="text-lg font-semibold mb-1">{item.title}</h3> {/* Adjusted margin */}
              <p className="text-muted-foreground">{item.company}</p>
              {/* Optional: Add placeholder image */}
              <div className="mt-3 h-32 bg-muted rounded flex items-center justify-center">
                 <Image
                   src={`https://picsum.photos/300/150?random=${20 + index}`}
                   alt={`${item.title} at ${item.company}`}
                   width={300}
                   height={150}
                   className="rounded object-cover"
                   data-ai-hint={item.dataAiHint}
                 />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* My Impressions Section */}
      <section ref={myImpressionsRef} className="mb-12 scroll-mt-20">
        <h2 className="text-3xl font-semibold mb-6 text-center">My Impressions</h2>
         <div className="p-4 text-center text-muted-foreground">
           <p>Share your experiences and thoughts.</p>
            {/* Add content for My Impressions section here */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="bg-muted h-40 rounded-lg flex items-center justify-center">
                    <Image src="https://picsum.photos/300/200?random=30" alt="Impression Placeholder 1" width={300} height={200} className="rounded-lg object-cover" data-ai-hint="student presentation"/>
                </div>
                 <div className="bg-muted h-40 rounded-lg flex items-center justify-center">
                    <Image src="https://picsum.photos/300/200?random=31" alt="Impression Placeholder 2" width={300} height={200} className="rounded-lg object-cover" data-ai-hint="group photo smiling"/>
                </div>
                 <div className="bg-muted h-40 rounded-lg flex items-center justify-center">
                    <Image src="https://picsum.photos/300/200?random=32" alt="Impression Placeholder 3" width={300} height={200} className="rounded-lg object-cover" data-ai-hint="campus life event"/>
                </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default CareerGuidancePage;
