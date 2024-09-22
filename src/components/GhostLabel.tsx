import React from "react";
import BlurFade from "@/components/magicui/blur-fade";

type GhostLabelProps = {
  text: string;
  blurFadeDuration: number;
};

const GhostLabel: React.FC<GhostLabelProps> = ({
  text,
  blurFadeDuration,
}: GhostLabelProps) => {
  return (
    <BlurFade duration={blurFadeDuration}>
      <p className="absolute -inset-y-[130px] -inset-x-[24px]  md:-inset-x-[50px] flex text-[150px] font-bold -z-0 opacity-[5%] font-anton">
        {text}
      </p>
    </BlurFade>
  );
};

export default GhostLabel;
