"use client";
import { cn } from "@/lib/utils";
import React from "react";

export const BentoGrid = ({ className, children }) => {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-1 gap-4 md:auto-rows-[18rem] md:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}) => {
  return (
    <div
      className={cn(
        "group/bento shadow-input row-span-1 flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 transition duration-200 hover:shadow-xl dark:border-white/[0.2] dark:bg-black dark:shadow-none",
        className
      )}
    >
      {/* ✅ نحصر الصورة داخل إطار ثابت */}
      <div className="relative w-full h-48 overflow-hidden rounded-lg">
        {/* الصورة */}
        {React.cloneElement(header, {
          fill: true,
          className: "object-cover rounded-lg",
        })}
      </div>

      {/* ✅ النص والأيقونة */}
      <div className="transition duration-200 group-hover/bento:translate-x-2 mt-3">
        {icon}
        <div className="mt-2 mb-2 font-sans font-bold text-neutral-600 dark:text-neutral-200">
          {title}
        </div>
        <div className="font-sans text-xs font-normal text-neutral-600 dark:text-neutral-300">
          {description}
        </div>
      </div>
    </div>
  );
};
