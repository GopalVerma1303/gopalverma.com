import React from "react";
import BlurFade from "@/components/magicui/blur-fade";

type GhostLabelProps = {
  text: string;
  blurFadeDelay: number;
};

const GhostLabel: React.FC<GhostLabelProps> = ({
  text,
  blurFadeDelay,
}: GhostLabelProps) => {
  return (
    <BlurFade delay={blurFadeDelay}>
      <p className="absolute -inset-y-[75px] -inset-x-[24px]  md:-inset-x-[35px] flex text-[100px] font-semibold -z-0 opacity-[6%] font-anton">
        {text}
      </p>
    </BlurFade>
  );
};

export default GhostLabel;
