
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
    <div className="container mx-auto py-12 px-4">
      <div className="relative w-full h-72 md:h-96 mb-12 rounded-lg overflow-hidden shadow-xl">
        <Image
          src="https://akpsi.org/wp-content/uploads/2021/12/Find-a-Mentor-Stock-Photo-scaled.jpeg"
          alt="Mentor-Mentee Program Banner"
          fill
          style={{ objectFit: 'cover' }}
          priority
          data-ai-hint="mentorship guidance support"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-center p-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Mentor-Mentee Program
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
            Fostering connections that inspire growth and professional development within our alumni community.
          </p>
        </div>
      </div>

       {/* Effect Cards Section */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {cardData.map((card) => (
           <Card key={card.id} className="bg-card text-card-foreground border hover:border-primary hover:shadow-xl transition-all duration-300 flex flex-col">
             <CardHeader>
               <CardTitle className="text-primary">{card.title}</CardTitle>
               <CardDescription className="text-muted-foreground">{card.description}</CardDescription>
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
             </CardContent>
           </Card>
         ))}
       </div>
    </div>
  );
}
