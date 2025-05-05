
'use client';

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Placeholder data for news items
const newsItems = [
  { id: 1, title: 'Alumni Meet 2025 Announced', imageUrl: 'https://picsum.photos/400/250?random=1', dataAiHint: 'group people meeting' },
  { id: 2, title: 'New Mentorship Program Launched', imageUrl: 'https://picsum.photos/400/250?random=2', dataAiHint: 'mentor student discussion' },
  { id: 3, title: 'Annual Fundraiser Exceeds Goals', imageUrl: 'https://picsum.photos/400/250?random=3', dataAiHint: 'celebration event donation' },
  { id: 4, title: 'Tech Talk Series: AI Innovation', imageUrl: 'https://picsum.photos/400/250?random=4', dataAiHint: 'technology presentation speaker' },
  { id: 5, title: 'Homecoming Dates Confirmed', imageUrl: 'https://picsum.photos/400/250?random=5', dataAiHint: 'university campus crowd' },
];

export default function CoverflowSlider() {
  return (
    <div className="w-full py-8">
      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        loop={true}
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
        className="mySwiper w-full pt-4 pb-12" // Added padding top/bottom for pagination/navigation
        style={{
          // Override Swiper's default navigation colors to match theme
          // @ts-ignore
          '--swiper-navigation-color': 'hsl(var(--primary))', // Use primary color (gold)
          '--swiper-pagination-color': 'hsl(var(--primary))', // Use primary color (gold)
        }}
      >
        {newsItems.map((item) => (
          <SwiperSlide key={item.id} style={{ width: '300px', height: '200px' }}> {/* Adjust slide size */}
            <div className="relative h-full w-full overflow-hidden rounded-lg shadow-lg bg-card">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                style={{ objectFit: 'cover' }}
                data-ai-hint={item.dataAiHint}
              />
              <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 p-2">
                <h3 className="text-sm font-semibold text-white truncate">{item.title}</h3>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
