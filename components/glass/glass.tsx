"use client";

export const Glass = ({
  children,
  className = "",
  style,
}: {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) => (
  <div className={`glass rounded-2xl ${className}`} style={style}>
    {children}
  </div>
);
