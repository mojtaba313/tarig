"use client";

interface BorderLightProps {
  place: "top" | "bottom" | "right" | "left";
  borderClassName?: string;
  lightClassName?: string;
}

const borderPos: Record<string, string> = {
  top: "bg-gradient-to-r w-1/2 h-px right-1/2 translate-x-1/2 top-0",
  bottom: "bg-gradient-to-r w-1/2 h-px right-1/2 translate-x-1/2 bottom-0",
  right: "bg-gradient-to-b h-1/2 w-px top-1/2 -translate-y-1/2 right-0",
  left: "bg-gradient-to-b h-1/2 w-px top-1/2 -translate-y-1/2 left-0",
};

const lightPos: Record<string, string> = {
  top: "right-0 -translate-y-1/2 top-0 translate-x-1/2",
  bottom: "right-0 translate-y-1/2 bottom-0 translate-x-1/2",
  right: "top-0 translate-y-1/2 right-0 -translate-x-1/2",
  left: "top-0 translate-y-1/2 left-0 translate-x-1/2",
};

export const BorderLight = ({
  borderClassName = "",
  lightClassName = "",
  place,
}: BorderLightProps) => (
  <div className="absolute overflow-hidden h-full w-full inset-0 pointer-events-none">
    <div className={`absolute blur-[0.5px] from-transparent via-teal-400 to-transparent ${borderPos[place]} ${borderClassName}`} />
    <div className={`absolute bg-teal-400 w-2 h-2 rounded-full blur-xl opacity-40 ${lightPos[place]} ${lightClassName}`} />
  </div>
);
