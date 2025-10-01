"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";

export const FlowingLogos = ({ data }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(containerRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 20,
        ease: "linear",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="overflow-hidden mt-8">
      <div
        ref={containerRef}
        className="flex w-[200%] space-x-8 items-center"
      >
        {data.map((item, idx) => (
          <img
            key={idx}
            src={item.image}
            alt={item.name}
            className="h-12 w-auto object-contain"
          />
        ))}
        {data.map((item, idx) => (
          <img
            key={idx + data.length}
            src={item.image}
            alt={item.name}
            className="h-12 w-auto object-contain"
          />
        ))}
      </div>
    </div>
  );
};
