import React from "react";

type GhostLabelProps = {
  text: string;
  className?: string;
  style?: React.CSSProperties;
};

const GhostLabel: React.FC<GhostLabelProps> = ({ text, className, style }) => {
  return (
    <p
      className={`mdx absolute -inset-y-[105px] -inset-x-[24px] md:-inset-x-[45px] flex text-[130px] font-semibold -z-0 opacity-[6%] font-anton pointer-events-none select-none ${className || ""}`}
      style={style}
    >
      {text}
    </p>
  );
};

export default GhostLabel;
