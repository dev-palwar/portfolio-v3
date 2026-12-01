import React from "react";
import { FaGithub, FaNodeJs, FaReact } from "react-icons/fa";
import { RiNextjsFill } from "react-icons/ri";
import { TbBrandTailwind } from "react-icons/tb";
import {
  SiChakraui,
  SiExpress,
  SiGraphql,
  SiJavascript,
  SiNpm,
  SiRedux,
  SiSass,
  SiTypescript,
  SiVite,
  SiWebpack,
  SiMongodb,
  SiFramer,
  SiPrisma,
  SiPython,
  SiHtml5,
  SiCss3,
  SiSocketdotio,
  SiMysql,
  SiShopify,
  SiDocker,
  SiZoom,
  SiResend,
  SiLeetcode,
  SiMedium,
  SiRedis,
  SiRazorpay,
  SiBun,
} from "react-icons/si";
import { IoLogoFirebase } from "react-icons/io5";
import { GoProjectSymlink, GoArrowRight } from "react-icons/go";
import { LiaLinkedinIn } from "react-icons/lia";
import { BsTwitter } from "react-icons/bs";
import { IoMdMail } from "react-icons/io";
import { CiGlobe } from "react-icons/ci";
import { GiBull } from "react-icons/gi";
import { cn } from "@/lib/utils";

const TECH_LABELS: Record<string, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  twitter: "X (Twitter)",
  email: "Email",
  website: "Website",
  react: "React",
  nextjs: "Next.js",
  tailwindcss: "Tailwind CSS",
  typescript: "TypeScript",
  javascript: "JavaScript",
  nodejs: "Node.js",
  mongodb: "MongoDB",
  expressjs: "Express.js",
  graphql: "GraphQL",
  chakraui: "Chakra UI",
  sass: "Sass",
  "framer-motion": "Framer Motion",
  redux: "Redux",
  webpack: "Webpack",
  npm: "npm",
  firebase: "Firebase",
  vite: "Vite",
  live: "Live",
  next: "Next",
  prisma: "Prisma",
  python: "Python",
  html: "HTML",
  css: "CSS",
  websocket: "WebSockets",
  leetcode: "LeetCode",
  medium: "Medium",
  redis: "Redis",
  bun: "Bun",
  razorpay: "Razorpay",
  bullmq: "BullMQ",
  mysql: "MySQL",
  shopify: "Shopify",
  docker: "Docker",
  zoom: "Zoom",
  resend: "Resend",
  "office.js": "Office.js",
};

const iconColorMap: Record<string, string> = {
  github: "text-github",
  linkedin: "text-linkedin",
  twitter: "text-twitter",
  email: "text-muted-foreground",
  website: "text-primary",
  react: "text-react",
  nextjs: "text-nextjs",
  tailwindcss: "text-tailwindcss",
  typescript: "text-typescript",
  javascript: "text-javascript",
  nodejs: "text-nodejs",
  mongodb: "text-mongodb",
  expressjs: "text-foreground-2",
  graphql: "text-graphql",
  chakraui: "text-chakraui",
  sass: "text-sass",
  "framer-motion": "text-framer-motion",
  redux: "text-redux",
  webpack: "text-webpack",
  npm: "text-npm",
  firebase: "text-firebase",
  vite: "text-vite",
  live: "text-foreground",
  next: "text-muted-foreground",
  prisma: "text-prisma",
  python: "text-[#3776AB]",
  html: "text-html",
  css: "text-css",
  websocket: "text-websocket",
  leetcode: "text-leetcode",
  medium: "text-medium",
  redis: "text-redis",
  bun: "text-bun",
  razorpay: "text-razorpay",
  bullmq: "text-bullmq",
  mysql: "text-[#4479A1]",
  shopify: "text-[#7AB55C]",
  docker: "text-[#2496ED]",
  zoom: "text-[#2D8CFF]",
  resend: "text-foreground",
};

const iconComponentMap: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  github: FaGithub,
  linkedin: LiaLinkedinIn,
  twitter: BsTwitter,
  email: IoMdMail,
  website: CiGlobe,
  react: FaReact,
  nextjs: RiNextjsFill,
  tailwindcss: TbBrandTailwind,
  typescript: SiTypescript,
  javascript: SiJavascript,
  nodejs: FaNodeJs,
  mongodb: SiMongodb,
  expressjs: SiExpress,
  graphql: SiGraphql,
  chakraui: SiChakraui,
  sass: SiSass,
  "framer-motion": SiFramer,
  redux: SiRedux,
  webpack: SiWebpack,
  npm: SiNpm,
  firebase: IoLogoFirebase,
  vite: SiVite,
  live: GoProjectSymlink,
  next: GoArrowRight,
  prisma: SiPrisma,
  python: SiPython,
  html: SiHtml5,
  css: SiCss3,
  websocket: SiSocketdotio,
  leetcode: SiLeetcode,
  medium: SiMedium,
  redis: SiRedis,
  bun: SiBun,
  razorpay: SiRazorpay,
  bullmq: GiBull,
  mysql: SiMysql,
  shopify: SiShopify,
  docker: SiDocker,
  zoom: SiZoom,
  resend: SiResend,
};

export function getTechLabel(name: string): string {
  const normalized = name.toLowerCase();
  return (
    TECH_LABELS[normalized] ??
    name.charAt(0).toUpperCase() + name.slice(1)
  );
}

interface RenderIconProps {
  name: string;
  url?: string;
  className?: string;
  withColor?: boolean;
  showTooltip?: boolean;
}

export function RenderIcon({
  name,
  url,
  className,
  withColor = false,
  showTooltip = true,
}: RenderIconProps) {
  const normalized = name.toLowerCase();
  const IconComponent = iconComponentMap[normalized];
  const label = getTechLabel(name);

  const iconClassName = cn(
    withColor ? iconColorMap[normalized] : "text-muted-foreground",
    className
  );

  const iconNode = IconComponent ? (
    <IconComponent className={iconClassName} />
  ) : (
    <span className={cn("text-[11px] font-mono leading-none", iconClassName)}>
      {label}
    </span>
  );

  const trigger = url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex items-center justify-center focus:outline-none"
    >
      {iconNode}
    </a>
  ) : (
    <span className="inline-flex items-center justify-center">{iconNode}</span>
  );

  if (!showTooltip) return trigger;

  return (
    <div className="relative inline-flex items-center group/icon focus-within:outline-none">
      {trigger}
      <div
        className={cn(
          "pointer-events-none absolute z-30 left-1/2 -translate-x-1/2 bottom-full mb-2",
          "px-2 py-0.5 rounded-md border border-border bg-popover text-[11px] font-mono text-popover-foreground shadow-sm",
          "opacity-0 translate-y-0.5 group-hover/icon:opacity-100 group-hover/icon:translate-y-0 group-focus-within/icon:opacity-100 transition-all duration-150 whitespace-nowrap"
        )}
        role="tooltip"
      >
        {label}
      </div>
    </div>
  );
}
