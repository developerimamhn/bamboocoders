'use client';

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

import "swiper/css";

const logos = [
  { name: "React", image: "https://logo.clearbit.com/react.dev" },
  { name: "Next.js", image: "https://logo.clearbit.com/nextjs.org" },
  { name: "TypeScript", image: "https://logo.clearbit.com/typescriptlang.org" },
  { name: "JavaScript", image: "https://logo.clearbit.com/mozilla.org" }, // JS docs under MDN
  { name: "Tailwind CSS", image: "https://logo.clearbit.com/tailwindcss.com" },
  { name: "Node.js", image: "https://logo.clearbit.com/nodejs.org" },
  { name: "Express.js", image: "https://logo.clearbit.com/expressjs.com" },
  { name: "MongoDB", image: "https://logo.clearbit.com/mongodb.com" },
  { name: "PostgreSQL", image: "https://logo.clearbit.com/postgresql.org" },
  { name: "MySQL", image: "https://logo.clearbit.com/mysql.com" },
  { name: "Prisma", image: "https://logo.clearbit.com/prisma.io" },
  { name: "GraphQL", image: "https://logo.clearbit.com/graphql.org" },
  { name: "Apollo GraphQL", image: "https://logo.clearbit.com/apollographql.com" },
  { name: "Redux", image: "https://logo.clearbit.com/redux.js.org" },
  { name: "Vue.js", image: "https://logo.clearbit.com/vuejs.org" },
  { name: "Nuxt.js", image: "https://logo.clearbit.com/nuxt.com" },
  { name: "Angular", image: "https://logo.clearbit.com/angular.dev" },
  { name: "Svelte", image: "https://logo.clearbit.com/svelte.dev" },
  { name: "Django", image: "https://logo.clearbit.com/djangoproject.com" },
  { name: "Flask", image: "https://logo.clearbit.com/palletsprojects.com" },
  { name: "Laravel", image: "https://logo.clearbit.com/laravel.com" },
  { name: "PHP", image: "https://logo.clearbit.com/php.net" },
  { name: "WordPress", image: "https://logo.clearbit.com/wordpress.org" },
  { name: "Framer", image: "https://logo.clearbit.com/framer.com" },
  { name: "Webflow", image: "https://logo.clearbit.com/webflow.com" },
  { name: "Figma", image: "https://logo.clearbit.com/figma.com" },
  { name: "Photoshop", image: "https://logo.clearbit.com/adobe.com" },
  { name: "GitHub", image: "https://logo.clearbit.com/github.com" },
  { name: "GitLab", image: "https://logo.clearbit.com/gitlab.com" },
  { name: "Docker", image: "https://logo.clearbit.com/docker.com" },
  { name: "Kubernetes", image: "https://logo.clearbit.com/kubernetes.io" },
  { name: "AWS", image: "https://logo.clearbit.com/aws.amazon.com" },
  { name: "Firebase", image: "https://logo.clearbit.com/firebase.google.com" },
  { name: "Vercel", image: "https://logo.clearbit.com/vercel.com" },
  { name: "Netlify", image: "https://logo.clearbit.com/netlify.com" },
  { name: "Bun", image: "https://logo.clearbit.com/bun.sh" },
  { name: "Yarn", image: "https://logo.clearbit.com/yarnpkg.com" },
  { name: "pnpm", image: "https://logo.clearbit.com/pnpm.io" },
];


// const logos = [
//   { image: "https://logo.clearbit.com/microsoft.com", name: "Microsoft" },
//   { image: "https://logo.clearbit.com/apple.com", name: "Apple" },
//   { image: "https://logo.clearbit.com/amazon.com", name: "Amazon" },
//   { image: "https://logo.clearbit.com/netflix.com", name: "Netflix" },
//   { image: "https://logo.clearbit.com/samsung.com", name: "Samsung" },
//   { image: "https://logo.clearbit.com/github.com", name: "GitHub" },
//   { image: "https://logo.clearbit.com/tesla.com", name: "Tesla" },
// ];

const Pagethree = () => {
  return (
    <div
      id="Blog"
      className="relative bgrounsseccli my-[60px] sm:my-[80px] md:my-[100px] lg:my-[130px] xl:my-[160px] 2xl:my-[190px] container mx-auto"
    >
      <h1 className="text-[24px] sm:text-[32px] md:text-[36px] lg:text-[40px] xl:text-[48px] 2xl:text-[64px] !text-left mb-10">
        Complete Support for Your Entire Tech Stack
      </h1>

      <Swiper
        modules={[Autoplay, FreeMode]}
        slidesPerView={10}
        spaceBetween={30}
        loop={true}
        freeMode={{
          enabled: true,
          momentum: false,
        }}
        autoplay={{
          delay: 1,
          disableOnInteraction: false,
        }}
        speed={1000} // smooth speed
        allowTouchMove={false}
        className="cursor-pointer flex justify-center items-center"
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
              width={80}
              height={40}
              className="object-contain grayscale hover:grayscale-0 transition"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Pagethree;
