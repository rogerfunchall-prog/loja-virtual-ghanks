import type { ElementType, ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Largura estreita para textos institucionais. */
  narrow?: boolean;
};

export function Container({
  children,
  className = "",
  as: Tag = "div",
  narrow = false,
}: ContainerProps) {
  return (
    <Tag
      className={`mx-auto w-full px-5 sm:px-6 lg:px-10 ${
        narrow ? "max-w-3xl" : "max-w-[1400px]"
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
