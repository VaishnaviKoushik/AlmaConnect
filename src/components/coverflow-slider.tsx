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
    imageUrl: 'https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img,w_1200,h_600/https://mite.ac.in/wp-content/uploads/2025/03/MITE_MECH_Anveshana_II_2024-25_3_MAR_2025-1200x600.jpg',
    dataAiHint: 'group people meeting',
    url: 'https://www.instagram.com/p/DEjUhQcMW-r/',
  },
  {
    id: 2,
    imageUrl: 'https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img,w_1200,h_600/https://mite.ac.in/wp-content/uploads/2024/08/MITE_Grassroot-2024_Web-1200x600.jpg',
    dataAiHint: 'mentor student discussion',
    url: 'https://mite.ac.in/mite-team-wins-grassroot-scheme-innovation-award/',
  },
  {
    id: 3,
    imageUrl: 'https://static.toiimg.com/thumb/msid-112601024,imgsize-75558,width-400,resizemode-4/112601024.jpg',
    dataAiHint: 'celebration event donation',
    url: 'https://timesofindia.indiatimes.com/education/news/mite-wins-two-best-project-of-the-year-awards-at-state-level-exhibition/articleshow/112601031.cms',
  },
  {
    id: 4,
    imageUrl: 'https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img,w_1024/https://mite.ac.in/wp-content/uploads/2025/04/Mech_Dept_Student_3rdPrice_DrAIT-1024x713.jpg',
    dataAiHint: 'technology presentation speaker',
    url: 'https://mite.ac.in/awards-and-achievements/',
  },
  {
    id: 5,
    imageUrl: 'https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img,w_1200,h_600/https://mite.ac.in/wp-content/uploads/2021/06/Anveshna_2020-1200x600.jpg',
    dataAiHint: 'university campus crowd',
    url: 'https://mite.ac.in/research/mite-secures-9th-prize-in-anveshana-a-state-level-project-competition/',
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
