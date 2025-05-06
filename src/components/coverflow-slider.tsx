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
    imageUrl: '/images/news1.jpg', // Updated image path
    dataAiHint: 'group people meeting',
    url: 'https://timesofindia.indiatimes.com/education/news/mite-wins-two-best-project-of-the-year-awards-at-state-level-exhibition/articleshow/112601031.cms',
  },
  {
    id: 2,
    imageUrl: '/images/news2.jpg', // Updated image path
    dataAiHint: 'mentor student discussion',
    url: 'https://www.daijiworld.com/news/newsDisplay.aspx?newsID=742848',
  },
  {
    id: 3,
    imageUrl: '/images/news3.jpg', // Updated image path
    dataAiHint: 'celebration event donation',
    url: 'https://mite.ac.in/category/flash-news/',
  },
  {
    id: 4,
    imageUrl: '/images/news4.jpg', // Updated image path
    dataAiHint: 'technology presentation speaker',
    url: 'http://mite.ac.in/',
  },
  {
    id: 5,
    imageUrl: '/images/news5.jpg', // Updated image path
    dataAiHint: 'university campus crowd',
    url: 'https://mite.ac.in/category/flash-news/',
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
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <Image
                  src={item.imageUrl}
                  alt="News Image"
                  fill
                  style={{ objectFit: 'cover' }}
                  loading="lazy"
                  data-ai-hint={item.dataAiHint}
                />
              </a>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
