'use client';

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

import "swiper/css";

const logos = [
  { image: "https://logo.clearbit.com/microsoft.com", name: "Microsoft" },
  { image: "https://logo.clearbit.com/apple.com", name: "Apple" },
  { image: "https://logo.clearbit.com/amazon.com", name: "Amazon" },
  { image: "https://logo.clearbit.com/netflix.com", name: "Netflix" },
  { image: "https://logo.clearbit.com/samsung.com", name: "Samsung" },
  { image: "https://logo.clearbit.com/github.com", name: "GitHub" },
  { image: "https://logo.clearbit.com/tesla.com", name: "Tesla" },
];

const Pagethree = () => {
  return (
    <div
      id="Blog"
      className="relative bgrounsseccli py-[60px] sm:py-[80px] md:py-[100px] lg:py-[130px] xl:py-[160px] 2xl:py-[190px] container mx-auto"
    >
      <h1 className="text-[24px] sm:text-[32px] md:text-[36px] lg:text-[40px] xl:text-[48px] 2xl:text-[64px] !text-left mb-10">
        Complete Support for Your Entire Tech Stack
      </h1>

      <Swiper
        modules={[Autoplay, FreeMode]}
        slidesPerView={4}
        spaceBetween={30}
        loop={true}
        freeMode={{
          enabled: true,
          momentum: false,
        }}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        speed={4000} // smooth speed
        allowTouchMove={false}
        className="cursor-pointer"
        onSwiper={(swiper) => {
          swiper.el.addEventListener("mouseenter", () => {
            swiper.autoplay.stop();
          });
          swiper.el.addEventListener("mouseleave", () => {
            swiper.autoplay.start();
          });
        }}
      >
        {logos.map((logo, index) => (
          <SwiperSlide key={index} className="flex justify-center items-center">
            <Image
              src={logo.image}
              alt={logo.name}
              width={120}
              height={60}
              className="object-contain grayscale hover:grayscale-0 transition"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Pagethree;
