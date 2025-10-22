"use client";
import React from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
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

export function BentoGridDemo3() {
  const items = [
    {
      title: "Innovative Product Design",
      description:
        "Transforming ideas into beautiful, functional products that inspire.",
      header: (
        <Image
          src={assets.prod1}
          alt="Innovative Product Design"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Design That Performs",
      description:
        "Blending aesthetics with performance for a seamless user experience.",
      header: (
        <Image
          src={assets.prod2}
          alt="Design That Performs"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconSignature className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Smart Product Strategy",
      description:
        "Crafting products that solve problems and deliver real value.",
      header: (
        <Image
          src={assets.prod3}
          alt="Smart Product Strategy"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconTableColumn className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "User-Centered Development",
      description:
        "Building around user needs for meaningful and lasting engagement.",
      header: (
        <Image
          src={assets.prod4}
          alt="User-Centered Development"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "From Concept to Launch",
      description:
        "Turning sketches into real, scalable, and market-ready products.",
      header: (
        <Image
          src={assets.prod5}
          alt="From Concept to Launch"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconBoxAlignTopLeft className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Sustainable Innovation",
      description:
        "Designing eco-friendly products for a smarter, greener future.",
      header: (
        <Image
          src={assets.prod6}
          alt="Sustainable Innovation"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconBoxAlignTopLeft className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Prototyping Excellence",
      description:
        "Visualizing and testing ideas fast to refine the perfect product.",
      header: (
        <Image
          src={assets.prod7}
          alt="Prototyping Excellence"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconBoxAlignTopLeft className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Seamless Collaboration",
      description:
        "Working hand-in-hand with clients to bring their vision to life.",
      header: (
        <Image
          src={assets.prod8}
          alt="Seamless Collaboration"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconBoxAlignTopLeft className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Cutting-Edge Technology",
      description:
        "Leveraging the latest tech to create products ahead of their time.",
      header: (
        <Image
          src={assets.prod9}
          alt="Cutting-Edge Technology"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconBoxAlignTopLeft className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Continuous Improvement",
      description:
        "Enhancing performance and usability through iteration and insight.",
      header: (
        <Image
          src={assets.prod10}
          alt="Continuous Improvement"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconBoxAlignTopLeft className="h-4 w-4 text-neutral-500" />,
    },
  ];

  return (
    <BentoGrid className="max-w-5xl mx-auto">
      {items.map((item, i) => (
        <BentoGridItem key={i} {...item} />
      ))}
    </BentoGrid>
  );
}
