import { SITE } from "@/lib/site";
import type { CSSProperties, ReactNode } from "react";

type PhotoProps = {
  name: string;
  className?: string;
  children: ReactNode;
};

export function photoStyle(name: string): CSSProperties | undefined {
  const url = SITE.photos[name];
  if (!url) {
    return undefined;
  }

  return {
    backgroundImage: `url("${url}")`,
    color: "transparent",
  };
}

export function hasPhoto(name: string): boolean {
  return Boolean(SITE.photos[name]);
}

export function Photo({ name, className, children }: PhotoProps) {
  const filled = hasPhoto(name);
  const classes = className ? `ph ${className}` : "ph";

  return (
    <div
      className={classes}
      data-photo={name}
      style={photoStyle(name)}
      role={filled ? "img" : undefined}
      aria-label={filled ? String(children) : undefined}
    >
      {children}
    </div>
  );
}
