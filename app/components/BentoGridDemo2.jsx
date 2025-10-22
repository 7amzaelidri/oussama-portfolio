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

export function BentoGridDemo2() {
  const items = [
    {
      title: "Creative Mobile App",
      description:
        "A sleek mobile experience crafted for modern users on every platform.",
      header: (
        <Image
          src={assets.app0}
          alt="Creative Mobile App"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Cross-Platform Power",
      description:
        "Develop once, run everywhere — seamless apps for iOS and Android.",
      header: (
        <Image
          src={assets.app1}
          alt="Cross-Platform Power"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Smooth Animations",
      description:
        "Delivering a delightful, fluid user experience through motion design.",
      header: (
        <Image
          src={assets.app2}
          alt="Smooth Animations"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Intuitive UI Design",
      description:
        "Clean layouts and smart navigation that users instantly understand.",
      header: (
        <Image
          src={assets.app3}
          alt="Intuitive UI Design"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "High Performance Apps",
      description:
        "Built for speed, responsiveness, and efficiency — no compromises.",
      header: (
        <Image
          src={assets.app4}
          alt="High Performance Apps"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Dark & Light Themes",
      description: "Beautifully adaptive designs for any mood or environment.",
      header: (
        <Image
          src={assets.app5}
          alt="Dark & Light Themes"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Real-Time Features",
      description:
        "Empowering apps with instant data updates and live interactions.",
      header: (
        <Image
          src={assets.app6}
          alt="Real-Time Features"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Push Notifications",
      description: "Engage users with timely updates and personalized alerts.",
      header: (
        <Image
          src={assets.app7}
          alt="Push Notifications"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Secure Data Handling",
      description:
        "Protecting privacy and ensuring security across every feature.",
      header: (
        <Image
          src={assets.app8}
          alt="Secure Data Handling"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "App Store Ready",
      description: "Fully optimized, tested, and deployed for top performance.",
      header: (
        <Image
          src={assets.app9}
          alt="App Store Ready"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Continuous Improvement",
      description:
        "We iterate, improve, and update to keep apps fresh and engaging.",
      header: (
        <Image
          src={assets.app10}
          alt="Continuous Improvement"
          className="rounded-lg object-cover"
        />
      ),
      icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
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
