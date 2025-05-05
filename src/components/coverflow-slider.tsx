'use client';

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const newsItems = [
  {
    id: 1,
    imageUrl: 'https://picsum.photos/400/250?random=1',
    dataAiHint: 'group people meeting',
  },
  {
    id: 2,
    imageUrl: 'https://picsum.photos/400/250?random=2',
    dataAiHint: 'mentor student discussion',
  },
  {
    id: 3,
    imageUrl: 'https://picsum.photos/400/250?random=3',
    dataAiHint: 'celebration event donation',
  },
  {
    id: 4,
    imageUrl: 'https://picsum.photos/400/250?random=4',
    dataAiHint: 'technology presentation speaker',
  },
  {
    id: 5,
    imageUrl: 'https://picsum.photos/400/250?random=5',
    dataAiHint: 'university campus crowd',
  },
];

export default function CoverflowSlider() {
  return (
    <div className="w-full px-4 py-8">
      <Swiper
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        loop={true}
        slidesPerView="auto"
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
        }}
      >
        {newsItems.map((item) => (
          <SwiperSlide
            key={item.id}
            style={{ width: '300px', height: '200px' }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-md bg-card">
              <Image
                src={item.imageUrl}
                alt="News Image"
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
  );
}
