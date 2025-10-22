"use client";
import React from "react";
import Image from "next/image";
import { assets, infoList, toolsData } from "@/assets/assets";

import { BentoGrid, BentoGridItem } from "./ui/bento-grid";
import {
  IconArrowWaveRightUp,
  IconBoxAlignRightFilled,
  IconBoxAlignTopLeft,
  IconClipboardCopy,
  IconFileBroken,
  IconSignature,
  IconTableColumn,
} from "@tabler/icons-react";

export function BentoGridDemo() {
  return (
    <>
      <BentoGrid className="max-w-4xl mx-auto">
        {items.map((item, i) => (
          <BentoGridItem
            key={i}
            title={item.title}
            description={item.description}
            header={item.header}
            icon={item.icon}
            className={i === 3 || i === 6 ? "md:col-span-2" : ""}
          />
        ))}
      </BentoGrid>
    </>
  );
}

const Skeleton = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100"></div>
);

const items = [
  {
    title: "Creative Website Development",
    description:
      "Building modern, high-performing websites with clean code and stunning visuals.",
    header: (
      <Image
        src={assets.site1}
        alt="Creative Website Development"
        className="rounded-lg object-cover"
      />
    ),
    icon: <IconFileBroken className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "UI/UX Design Mastery",
    description:
      "Crafting user-centered interfaces that deliver seamless digital experiences.",
    header: (
      <Image
        src={assets.site2}
        alt="UI/UX Design Mastery"
        className="rounded-lg object-cover"
      />
    ),
    icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Responsive Design",
    description:
      "Ensuring your website looks perfect on every device — desktop, tablet, or mobile.",
    header: (
      <Image
        src={assets.site3}
        alt="Responsive Design"
        className="rounded-lg object-cover"
      />
    ),
    icon: <IconSignature className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "SEO Optimization",
    description:
      "Boost your website’s visibility with fast, optimized, and search-friendly pages.",
    header: (
      <Image
        src={assets.site4}
        alt="SEO Optimization"
        className="rounded-lg object-cover"
      />
    ),
    icon: <IconTableColumn className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "E-Commerce Solutions",
    description:
      "Designing smooth shopping experiences that convert visitors into customers.",
    header: (
      <Image
        src={assets.site5}
        alt="E-Commerce Solutions"
        className="rounded-lg object-cover"
      />
    ),
    icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Custom Web Applications",
    description:
      "Transforming complex ideas into functional and scalable web applications.",
    header: (
      <Image
        src={assets.site6}
        alt="Custom Web Applications"
        className="rounded-lg object-cover"
      />
    ),
    icon: <IconBoxAlignTopLeft className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Portfolio & Creative Sites",
    description:
      "Showcasing your brand or work through elegant, interactive portfolio designs.",
    header: (
      <Image
        src={assets.site7}
        alt="Portfolio & Creative Sites"
        className="rounded-lg object-cover"
      />
    ),
    icon: <IconBoxAlignTopLeft className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Landing Page Design",
    description:
      "High-converting landing pages built for marketing campaigns and product launches.",
    header: (
      <Image
        src={assets.site8}
        alt="Landing Page Design"
        className="rounded-lg object-cover"
      />
    ),
    icon: <IconBoxAlignTopLeft className="h-4 w-4 text-neutral-500" />,
  },
];
