import type { Metadata } from "next";
import { SITE_CONFIG, buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Inside Our Tray Factory in Boxing, Shandong | Hengwangyuan",
  description:
    "Learn about Hengwangyuan Stretch Products Factory in Xingfu Town, Boxing County, Shandong, China — making commercial stainless steel trays and aluminum baking pans.",
  path: "/about",
  image: SITE_CONFIG.factoryOgImage,
  imageAlt: SITE_CONFIG.factoryOgAlt,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
