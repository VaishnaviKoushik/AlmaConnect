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
    imageUrl: 'https://akpsi.org/wp-content/uploads/2021/12/Find-a-Mentor-Stock-Photo-scaled.jpeg', // Updated image URL
    dataAiHint: 'mentor meeting discussion', // Updated AI hint
  },
  {
    id: 2,
    title: 'Become a Mentor',
    description: 'Share your knowledge and experience with current students.',
    imageUrl: 'https://mentoringuniversity.com/wp-content/uploads/2020/09/Untitled-design-2-1080x675.png', // Updated image URL
    dataAiHint: 'person teaching presentation', // Updated AI hint
  },
  {
    id: 3,
    title: 'Program Benefits',
    description: 'Learn about the advantages of participating in the program.',
    imageUrl: 'https://trafft.com/wp-content/uploads/2022/11/mentorship.jpg', // Updated image URL
    dataAiHint: 'group discussion collaboration', // Updated AI hint
  },
   {
    id: 4,
    title: 'Success Stories',
    description: 'Read about positive experiences from past participants.',
    imageUrl: 'https://www.advancingnortheast.in/wp-content/uploads/2021/12/Success-stories-e1639374913809.png', // Updated image URL
    dataAiHint: 'success graph chart', // Updated AI hint
  },
   {
    id: 5,
    title: 'How to Join',
    description: 'Find out the steps to get involved as a mentor or mentee.',
    imageUrl: 'https://cdn5.vectorstock.com/i/1000x1000/62/59/four-steps-infographic-vector-2276259.jpg', // Updated image URL
    dataAiHint: 'steps infographic', // Updated AI hint
  },
   {
    id: 6,
    title: 'Upcoming Events',
    description: 'Stay updated on networking and program-related events.',
    imageUrl: 'https://picsum.photos/400/250?random=26',
    dataAiHint: 'calendar event schedule',
  },
];


export default function MentorMenteePage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold mb-8 text-center text-black">Mentor-Mentee Program</h1> {/* Changed color, increased size, removed underline */}

       {/* Effect Cards Section */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {cardData.map((card) => (
           <Card key={card.id} className="bg-white text-black hover:shadow-xl transition-shadow duration-300 flex flex-col"> {/* Added bg-white and text-black */}
             <CardHeader>
               <CardTitle className="text-black">{card.title}</CardTitle> {/* Ensured title is black */}
               <CardDescription className="text-gray-700">{card.description}</CardDescription> {/* Adjusted description color for readability */}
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
    </div>
  );
}



