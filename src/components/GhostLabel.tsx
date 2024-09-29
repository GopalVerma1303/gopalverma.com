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
      <p className="absolute -inset-y-[105px] -inset-x-[24px]  md:-inset-x-[45px] flex text-[130px] font-semibold -z-0 opacity-[6%] font-anton">
        {text}
      </p>
    </BlurFade>
  );
};

export default GhostLabel;
