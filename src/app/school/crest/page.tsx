import type { Metadata } from "next";
import { Crest } from "@/templates/school/crest";

export const metadata: Metadata = {
  title: "Crest · School",
  description: "Crest — a heritage school template with a gate-opening intro.",
};

export default function CrestPage() {
  return <Crest />;
}
