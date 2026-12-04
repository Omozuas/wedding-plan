import type { Metadata } from "next";
import { Spark } from "@/templates/school/spark";

export const metadata: Metadata = {
  title: "Spark · School",
  description: "Spark — a modern, professional school template with a photo-wipe intro.",
};

export default function SparkPage() {
  return <Spark />;
}
