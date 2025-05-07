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

const CareerGuidancePage = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const higherEducationRef = useRef<HTMLDivElement>(null);
  const startersRef = useRef<HTMLDivElement>(null);
  const jobsInternshipsRef = useRef<HTMLDivElement>(null);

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
      default:
        return;
    }

    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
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
        default:
          return;
      }

      ref.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [activeSection]);

  const higherEducationImages = [
    { src: 'https://picsum.photos/400/300?random=6', alt: 'Higher Education 1', caption: 'Caption for Higher Education 1',dataAiHint: 'university campus' },
    { src: 'https://picsum.photos/400/300?random=7', alt: 'Higher Education 2', caption: 'Caption for Higher Education 2',dataAiHint: 'students graduation' },
    { src: 'https://picsum.photos/400/300?random=8', alt: 'Higher Education 3', caption: 'Caption for Higher Education 3',dataAiHint: 'university library' },
  ];

  const startersImages = [
    { src: 'https://picsum.photos/400/300?random=9', alt: 'Starters 1', caption: 'Caption for Starters 1',dataAiHint: 'business team meeting' },
    { src: 'https://picsum.photos/400/300?random=10', alt: 'Starters 2', caption: 'Caption for Starters 2',dataAiHint: 'teamwork collaboration' },
    { src: 'https://picsum.photos/400/300?random=11', alt: 'Starters 3', caption: 'Caption for Starters 3',dataAiHint: 'startups office' },
  ];

  const jobsInternshipRows = [
    [
      { title: 'Software Engineer', company: 'Tech Inc.' ,dataAiHint: 'software engineers' },
      { title: 'Marketing Intern', company: 'Ad Agency',dataAiHint: 'marketing internship' },
    ],
    [
      { title: 'Data Analyst', company: 'Analytics Co.',dataAiHint: 'data analysts' },
      { title: 'Web Designer', company: 'Design Studio',dataAiHint: 'web designers' },
    ],
    [
      { title: 'Project Manager', company: 'Global Corp',dataAiHint: 'project management' },
      { title: 'Research Assistant', company: 'Research Lab',dataAiHint: 'research assistants' },
    ],
  ];

  return (
    <div className="container mx-auto py-12">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-4xl font-bold underline text-primary">Career Guidance</h1> {/* Changed text color to primary */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Sections
            </Button>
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
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Higher Education Section */}
      <section ref={higherEducationRef} className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-center">Higher Education</h2> {/* Added text-center */}
        <div className="flex flex-col gap-4">
          {higherEducationImages.map((image, index) => (
            <div key={index} className="flex flex-col items-center">
              <Image
                src={image.src}
                alt={image.alt}
                width={400}
                height={300}
                className="rounded-md shadow-md"
                data-ai-hint={image.dataAiHint}
              />
              <p className="text-sm text-muted-foreground mt-2">{image.caption}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Starters Section */}
      <section ref={startersRef} className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-center">Starters</h2> {/* Added text-center */}
        <div className="flex flex-col gap-4">
          {startersImages.map((image, index) => (
            <div key={index} className="flex flex-col items-center">
              <Image
                src={image.src}
                alt={image.alt}
                width={400}
                height={300}
                className="rounded-md shadow-md"
                data-ai-hint={image.dataAiHint}
              />
              <p className="text-sm text-muted-foreground mt-2">{image.caption}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Jobs/Internships Section */}
      <section ref={jobsInternshipsRef} className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-center">Jobs/Internships</h2> {/* Added text-center */}
        <div className="grid grid-cols-2 gap-4">
          {jobsInternshipRows.map((row, rowIndex) => (
            <React.Fragment key={rowIndex}>
              {row.map((item, itemIndex) => (
                <div key={itemIndex} className="p-4 rounded-md shadow-md bg-card text-card-foreground"> {/* Added background and text color for visibility */}
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.company}</p>
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CareerGuidancePage;
