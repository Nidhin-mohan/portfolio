import type { Metadata } from "next";
import { Anton } from "next/font/google";
import GenjutsuStage from "@/components/genjutsu/GenjutsuStage";

const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Tsukuyomi | Experiment 01 | Nidhin Mohan",
  description:
    "Hold eye contact to enter the illusion. One second passes as seventy-two hours in this WebGL experiment.",
  robots: { index: false, follow: false },
};

export default function GenjutsuPage() {
  return (
    <div className={display.variable}>
      <GenjutsuStage />
    </div>
  );
}
