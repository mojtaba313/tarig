"use client";

import { type ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?: "div" | "section" | "article";
  hover?: boolean;
}

export function Card({
  children,
  className = "",
  style,
  as: Tag = "div",
  hover = false,
}: CardProps) {
  return (
    <Tag
      className={`glass rounded-2xl transition-all duration-300 ${
        hover
          ? "hover:shadow-xl hover:shadow-(--accent)/5 hover:border-(--accent)/30 hover:-translate-y-0.5 cursor-pointer"
          : ""
      } ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
}

function CardHeader({
  children,
  className = "",
  ...props
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`px-5 py-4 border-b ${className}`}
      style={{ borderColor: "var(--glass-border)" }}
      {...props}
    >
      {children}
    </div>
  );
}

function CardBody({
  children,
  className = "",
  ...props
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`px-5 py-4 ${className}`} {...props}>
      {children}
    </div>
  );
}

function CardFooter({
  children,
  className = "",
  ...props
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`px-5 py-4 border-t ${className}`}
      style={{ borderColor: "var(--glass-border)" }}
      {...props}
    >
      {children}
    </div>
  );
}

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
