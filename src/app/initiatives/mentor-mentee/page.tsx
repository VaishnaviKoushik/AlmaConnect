'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import Image from 'next/image';

// Sample data for mentor/mentee cards
const cardData = [
  {
    id: 1,
    title: 'Find Your Mentor',
    description: 'Connect with experienced alumni who can guide your career path.',
    imageUrl: 'https://akpsi.org/wp-content/uploads/2021/12/Find-a-Mentor-Stock-Photo-scaled.jpeg',
    dataAiHint: 'mentor meeting discussion',
  },
  {
    id: 2,
    title: 'Become a Mentor',
    description: 'Share your knowledge and experience with current students.',
    imageUrl: 'https://mentoringuniversity.com/wp-content/uploads/2020/09/Untitled-design-2-1080x675.png',
    dataAiHint: 'person teaching presentation',
  },
  {
    id: 3,
    title: 'Program Benefits',
    description: 'Learn about the advantages of participating in the program.',
    imageUrl: 'https://trafft.com/wp-content/uploads/2022/11/mentorship.jpg',
    dataAiHint: 'group discussion collaboration',
  },
   {
    id: 4,
    title: 'Success Stories',
    description: 'Read about positive experiences from past participants.',
    imageUrl: 'https://www.advancingnortheast.in/wp-content/uploads/2021/12/Success-stories-e1639374913809.png',
    dataAiHint: 'success graph chart',
  },
   {
    id: 5,
    title: 'How to Join',
    description: 'Find out the steps to get involved as a mentor or mentee.',
    imageUrl: 'https://cdn5.vectorstock.com/i/1000x1000/62/59/four-steps-infographic-vector-2276259.jpg',
    dataAiHint: 'steps infographic',
  },
   {
    id: 6,
    title: 'Upcoming Events',
    description: 'Stay updated on networking and program-related events.',
    imageUrl: 'https://cdn.forumcomm.com/dims4/default/ea5ee78/2147483647/strip/true/crop/2604x1736%2B1278%2B0/resize/840x560!/quality/90/?url=https%3A%2F%2Fforum-communications-production-web.s3.us-west-2.amazonaws.com%2Fbrightspot%2F09%2F7f%2Ffb7a8ebd42ac90a510385ac13d72%2Fupcomingeventsadobestock-265755125.jpg', // Updated image URL
    dataAiHint: 'calendar event schedule', // Kept the hint as it's still relevant
  },
];


export default function MentorMenteePage() {
  return (
    // Container moved to main content area, header is handled by layout
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold mb-8 text-center text-black">Mentor-Mentee Program</h1>

       {/* Effect Cards Section */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {cardData.map((card) => (
           <Card key={card.id} className="bg-white text-black hover:shadow-xl transition-shadow duration-300 flex flex-col">
             <CardHeader>
               <CardTitle className="text-black">{card.title}</CardTitle>
               <CardDescription className="text-gray-700">{card.description}</CardDescription>
             </CardHeader>
             <CardContent className="flex-grow flex flex-col justify-between">
                <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden">
                 <Image
                   src={card.imageUrl}
                   alt={card.title}
                   fill
                   style={{ objectFit: 'cover' }}
                   className="rounded-lg"
                   data-ai-hint={card.dataAiHint}
                   loading="lazy"
                 />
               </div>
                {/* Optionally add more content or actions here */}
             </CardContent>
           </Card>
         ))}
       </div>
       {/* Footer is handled by layout */}
    </div>
  );
}
