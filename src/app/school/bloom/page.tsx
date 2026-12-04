import type { Metadata } from "next";
import { Bloom } from "@/templates/school/bloom";

export const metadata: Metadata = {
  title: "Bloom · School",
  description: "Bloom — a playful primary and nursery school template.",
};

export default function BloomPage() {
  return <Bloom />;
}
