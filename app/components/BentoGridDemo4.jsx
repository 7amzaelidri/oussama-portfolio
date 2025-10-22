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

export function BentoGridDemo4() {
  const items = [
    {
      title: "Brand Identity Creation",
      description:
        "Crafting unique and memorable identities that define your business.",
      header: (
        <Image
          src={assets.brand1}
          alt="Brand Identity Creation"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Logo Design Excellence",
      description:
        "Designing impactful logos that capture the essence of your brand.",
      header: (
        <Image
          src={assets.brand2}
          alt="Logo Design Excellence"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Visual Brand Strategy",
      description:
        "Building cohesive visual systems for consistent brand recognition.",
      header: (
        <Image
          src={assets.brand3}
          alt="Visual Brand Strategy"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Creative Storytelling",
      description: "Transforming your vision into a powerful visual narrative.",
      header: (
        <Image
          src={assets.brand4}
          alt="Creative Storytelling"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Modern Rebranding",
      description:
        "Refreshing existing brands to stay relevant in a fast-changing world.",
      header: (
        <Image
          src={assets.brand5}
          alt="Modern Rebranding"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Typography & Color Systems",
      description:
        "Designing visual harmony with the right fonts and color palettes.",
      header: (
        <Image
          src={assets.brand6}
          alt="Typography & Color Systems"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Packaging Design",
      description:
        "Creating packaging that tells your brand story at first glance.",
      header: (
        <Image
          src={assets.brand7}
          alt="Packaging Design"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Digital Brand Presence",
      description: "Designing visuals that make your brand stand out online.",
      header: (
        <Image
          src={assets.brand8}
          alt="Digital Brand Presence"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Brand Guidelines",
      description:
        "Defining clear standards for consistent and professional branding.",
      header: (
        <Image
          src={assets.brand9}
          alt="Brand Guidelines"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Creative Direction",
      description:
        "Guiding the artistic vision to align visuals with brand values.",
      header: (
        <Image
          src={assets.brand10}
          alt="Creative Direction"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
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
