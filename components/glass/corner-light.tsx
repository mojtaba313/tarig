"use client";

interface CornerLightProps {
  place: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  borderClassName?: string;
  lightClassName?: string;
}

const placement: Record<string, string> = {
  "top-right": "top-0 right-0",
  "top-left": "top-0 left-0",
  "bottom-right": "bottom-0 right-0",
  "bottom-left": "bottom-0 left-0",
};

const border: Record<string, string> = {
  "top-right": "border-t-2 border-r-2 rounded-tr-[inherit]",
  "top-left": "border-t-2 border-l-2 rounded-tl-[inherit]",
  "bottom-right": "border-b-2 border-r-2 rounded-br-[inherit]",
  "bottom-left": "border-b-2 border-l-2 rounded-bl-[inherit]",
};

const mask: Record<string, string> = {
  "top-right": "radial-gradient(ellipse at 100% 0%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 60%)",
  "top-left": "radial-gradient(ellipse at 0% 0%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 60%)",
  "bottom-right": "radial-gradient(ellipse at 100% 100%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 60%)",
  "bottom-left": "radial-gradient(ellipse at 0% 100%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 60%)",
};

const translate: Record<string, string> = {
  "top-right": "-translate-y-1/4 translate-x-1/4",
  "top-left": "-translate-y-1/4 -translate-x-1/4",
  "bottom-right": "translate-y-1/4 translate-x-1/4",
  "bottom-left": "translate-y-1/4 -translate-x-1/4",
};

export const CornerLight = ({
  borderClassName = "",
  lightClassName = "bg-teal-400",
  place,
}: CornerLightProps) => (
  <div
    className="absolute w-full h-full inset-0 pointer-events-none overflow-hidden"
    style={{ borderRadius: "inherit" }}
  >
    <div
      style={{ maskImage: mask[place], WebkitMaskImage: mask[place] }}
      className={`absolute w-1/2 h-1/2 ${placement[place]} ${border[place]} border-teal-400 ${borderClassName}`}
    />
    <div
      className={`absolute w-10 h-10 rounded-full blur-xl opacity-40 ${placement[place]} ${translate[place]} ${lightClassName}`}
    />
  </div>
);
