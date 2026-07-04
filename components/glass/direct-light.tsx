"use client";

interface DirectLightProps {
  place: "right" | "left";
  className?: string;
}

export const DirectLight = ({ place, className = "" }: DirectLightProps) => {
  const isRight = place === "right";
  const rotate = isRight ? "-rotate-15" : "rotate-15";
  const mask = isRight
    ? "linear-gradient(-90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 15%, rgba(0,0,0,0) 65%)"
    : "linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 15%, rgba(0,0,0,0) 65%)";

  return (
    <div
      className={`absolute w-full h-full inset-0 overflow-hidden rounded-[inherit] pointer-events-none ${className}`}
    >
      <div
        className={`absolute top-5 w-[130%] ${isRight ? "right-0 origin-top-right" : "left-0"} ${rotate}`}
        style={{
          height: "22%",
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      >
        <div
          className="w-full h-full"
          style={{
            background:
              "linear-gradient(180deg, transparent 5%, rgba(45,212,191,0.35) 22%, rgba(255,255,255,0.18) 38%, rgba(45,212,191,0.3) 55%, rgba(45,212,191,0.1) 70%, transparent 88%)",
            filter: "blur(1px)",
          }}
        />
      </div>
    </div>
  );
};
