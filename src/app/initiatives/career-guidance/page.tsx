// Ensure this is at the top of the file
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
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, EffectCoverflow } from 'swiper/modules';
import { Separator } from '@/components/ui/separator'; // Import Separator

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-coverflow';

const startersData: { id: number; imageUrl: string; dataAiHint: string }[] = [
  {
    id: 1,
    imageUrl: 'https://static-asset.inc42.com/logo/blackfrog-technologies.png',
    dataAiHint: 'blackfrog logo',
  },
  {
    id: 2,
    imageUrl: 'https://pacewisdom.com/assets/imgs/Home/logo-v-svg.svg',
    dataAiHint: 'pacewisdom logo'
  },
  {
    id: 3,
    imageUrl: 'https://www.accelerlabsolutions.com/uploads/logo/24107620d8558334e2f0edae357c0c05.png',
    dataAiHint: 'accelerlab logo'
  },
  {
    id: 4,
    imageUrl: 'https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=100086733804101',
    dataAiHint: 'accelerlab facebook'
  },
  {
    id: 5,
    imageUrl: 'https://yt3.googleusercontent.com/ytc/AIdro_lKWTzqovGg-Z4PvvDvfd99hBPExhXYg1fAtrDQv81PVA=s900-c-k-c0x00ffffff-no-rj',
    dataAiHint: 'hebbars kitchen logo',
  },
   {
    id: 6,
    imageUrl: 'https://media.licdn.com/dms/image/v2/D560BAQFIKui49s8OXw/company-logo_200_200/company-logo_200_200/0/1714375112385/tachus_technology_pvt_ltd_logo?e=2147483647&v=beta&t=6RyIMlloPNYeYha6pxt0GDgZen63EIWOMFH8p8jiVRM',
    dataAiHint: 'tachus logo',
  },
  {
    id: 7,
    imageUrl: 'https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=100063898179996',
    dataAiHint: 'trividtrans logo',
  },
  {
    id: 8,
    imageUrl: 'https://media.licdn.com/dms/image/v2/C4E0BAQFcStNTRoYoxQ/company-logo_200_200/company-logo_200_200/0/1631305752205?e=2147483647&v=beta&t=kjLbL7ALK6x_rXwcVBbOCQKU-8g482maNyQ6-u5oyGg',
    dataAiHint: 'global3d labs',
  },
  {
    id: 9,
    imageUrl: 'https://media.licdn.com/dms/image/v2/D560BAQHgWcBaaqpFOg/company-logo_200_200/company-logo_200_200/0/1698829423038/mindstack_solutions_logo?e=2147483647&v=beta&t=PJLGBts0cZV2GT_IcxcUA0PnHL_fn4jlMaZ58xY7Qwg',
    dataAiHint: 'mindstack logo',
  },
  {
    id: 10,
    imageUrl: 'https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=100063921739014',
    dataAiHint: 'appinsight logo',
  },
  {
    id: 11,
    imageUrl: 'https://media.licdn.com/dms/image/v2/C4E0BAQE_FLEGznk3nw/company-logo_200_200/company-logo_200_200/0/1639031334975/ddda_logo?e=2147483647&v=beta&t=oqYTHfD1ZI-GdS_bTbDSgC9jNwYQ-HzAgnjRMx26Sp8',
    dataAiHint: 'trionix logo',
  }
];


const CareerGuidancePage = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const overviewRef = useRef<HTMLDivElement>(null); // Add ref for the new section
  const higherEducationRef = useRef<HTMLDivElement>(null);
  const startersRef = useRef<HTMLDivElement>(null);
  const jobsInternshipsRef = useRef<HTMLDivElement>(null);
  const myImpressionsRef = useRef<HTMLDivElement>(null); // Add ref for the new section

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId); // Keep track of the active section if needed

    let ref;
    switch (sectionId) {
      case 'overview': // Add case for overview
        ref = overviewRef;
        break;
      case 'higherEducation':
        ref = higherEducationRef;
        break;
      case 'starters':
        ref = startersRef;
        break;
      case 'jobsInternships':
        ref = jobsInternshipsRef;
        break;
      case 'myImpressions':
        ref = myImpressionsRef;
        break;
      default:
        return;
    }

    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
          const sectionId = entry.target.id;
           // Update active section based on visibility if needed for styling/state
           // setActiveSection(sectionId);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const refs = [overviewRef, higherEducationRef, startersRef, jobsInternshipsRef, myImpressionsRef]; // Add overviewRef
    refs.forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });


    return () => {
       refs.forEach(ref => {
        if (ref.current) observer.unobserve(ref.current);
       });
    };
  }, []);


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
    // Container moved to main content area, header is handled by layout
    <div className="container mx-auto py-12 px-4">
      <div className="mb-8">
        {/* Banner Image */}
         <Image
            src="https://www.cigi.org/public/uploads/content_img/3G3qOktKUNbIa3olenY3MEesXc1XHx1663074885.png"
            alt="Career Guidance Banner"
            width={1000} // Reduced width
            height={562} // Adjusted height proportionally or set as needed
            className="mx-auto rounded-lg shadow-md mb-4" // Center the image and add margin bottom
            data-ai-hint="career guidance poster"
        />
         {/* Sections Dropdown Button - Moved below the image and aligned left */}
         <div className="flex justify-start">
           <DropdownMenu>
             <DropdownMenuTrigger asChild>
               <Button variant="outline">Sections</Button>
             </DropdownMenuTrigger>
             <DropdownMenuContent align="start"> {/* Align dropdown content to the start (left) */}
                <DropdownMenuItem onSelect={() => scrollToSection('overview')}> {/* Add Overview */}
                 Overview
               </DropdownMenuItem>
               <DropdownMenuItem onSelect={() => scrollToSection('higherEducation')}>
                 Higher Education
               </DropdownMenuItem>
               <DropdownMenuItem onSelect={() => scrollToSection('starters')}>
                 Starters
               </DropdownMenuItem>
               <DropdownMenuItem onSelect={() => scrollToSection('jobsInternships')}>
                 Jobs/Internships
               </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => scrollToSection('myImpressions')}>
                  My Impressions
                </DropdownMenuItem>
             </DropdownMenuContent>
           </DropdownMenu>
         </div>
      </div>

       {/* Overview Section */}
       <section id="overview" ref={overviewRef} className="mb-16 scroll-mt-20">
         <h2 className="text-3xl font-semibold mb-6 text-center">Overview</h2>
         {/* Horizontal Separator moved here, increased height for boldness */}
         <Separator className="my-4 bg-primary h-[2px]" />
          <div className="p-4 text-center text-muted-foreground">
            <p>
              Through the Alumni Career Assistance Programme (ACAP) we connect you to alumni who have been there, done that and succeeded in achieving the same. We aim to provide the students a seamless placement procedure with the alumni community helping them cross any hurdle that may arise.
            </p>
          </div>
       </section>




      {/* Higher Education Section */}
      <section id="higherEducation" ref={higherEducationRef} className="mb-16 scroll-mt-20">
        <h2 className="text-4xl font-semibold mb-6 text-center">Higher Education</h2> {/* Increased font size */}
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
      <section id="starters" ref={startersRef} className="mb-16 scroll-mt-20">
        <h2 className="text-3xl font-semibold mb-6 text-center">Starters</h2>
         <div className="w-full px-4 py-8">
           <Swiper
             effect="coverflow"
             grabCursor={true}
             centeredSlides={true}
             loop={startersData.length > 0} // Only loop if there are slides
             slidesPerView={'auto'}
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
                // @ts-ignore
                '--swiper-navigation-color': 'hsl(var(--primary))',
                '--swiper-pagination-color': 'hsl(var(--primary))',
                width: '100%',
              }}
           >
             {startersData.length > 0 ? startersData.map((item) => (
               <SwiperSlide key={item.id} style={{ width: '300px', height: '200px' }}>
                 <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-md bg-card p-4 flex items-center justify-center">
                   <Image
                     src={item.imageUrl}
                     alt={`Starter ${item.id}`}
                     width={item.imageUrl.endsWith('.svg') || item.imageUrl.includes('accelerlabsolutions') || item.imageUrl.includes('fbsbx.com') || item.imageUrl.includes('inc42.com') || item.imageUrl.includes('yt3.googleusercontent.com') || item.imageUrl.includes('media.licdn.com') ? 150 : 300}
                     height={item.imageUrl.endsWith('.svg') || item.imageUrl.includes('accelerlabsolutions') || item.imageUrl.includes('fbsbx.com') || item.imageUrl.includes('inc42.com') || item.imageUrl.includes('yt3.googleusercontent.com') || item.imageUrl.includes('media.licdn.com') ? 75 : 200}
                     style={{ objectFit: 'contain' }}
                     loading="lazy"
                     data-ai-hint={item.dataAiHint}
                   />
                 </div>
               </SwiperSlide>
             )) : (
                <div className="text-center text-muted-foreground p-8">No starter information available yet.</div>
             )}
           </Swiper>
         </div>
      </section>

      {/* Jobs/Internships Section */}
      <section id="jobsInternships" ref={jobsInternshipsRef} className="mb-16 scroll-mt-20">
        <h2 className="text-3xl font-semibold mb-6 text-center">Jobs/Internships</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobsInternshipRows.flat().map((item, index) => (
            <div key={index} className="p-4 rounded-lg shadow-md bg-card text-card-foreground hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
              <p className="text-muted-foreground">{item.company}</p>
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
      <section id="myImpressions" ref={myImpressionsRef} className="mb-12 scroll-mt-20">
        <h2 className="text-3xl font-semibold mb-6 text-center">My Impressions</h2>
         <div className="p-4 text-center text-muted-foreground">
           <p>Share your experiences and thoughts.</p>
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
      {/* Footer is handled by layout */}
    </div>
  );
};

export default CareerGuidancePage;
