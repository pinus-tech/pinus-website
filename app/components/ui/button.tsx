import React from "react";
import Link from "next/link";
import { cn } from "../lib/utils";

interface ButtonStyleProps {
  className?: string;
  variant?: keyof typeof buttonVariant;
  size?: keyof typeof buttonSize;
  outline?: boolean;
  rounding?: "full" | "3xl" | "2xl" | "xl" | "lg" | "md" | "sm" | "none" | "base";
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonStyleProps;

type ButtonLinkProps = React.ComponentProps<typeof Link> & ButtonStyleProps;

// Each variant sets its colour once as --button; buttonFill below uses it.
const buttonVariant = {
  blue: {
    solid: "[--button:var(--pn-primary)] text-pn-on-primary",
    outline: "[--button:var(--pn-primary)] text-pn-primary",
  },
  yellow: {
    solid: "[--button:var(--pn-brand-yellow)] text-pn-on-yellow",
    outline: "[--button:var(--pn-brand-yellow)] text-pn-tone-yellow-ink",
  },
  red: {
    solid: "[--button:var(--pn-brand-red)] text-pn-on-accent",
    outline: "[--button:var(--pn-brand-red)] text-pn-brand-red",
  },
  black: {
    solid: "[--button:var(--pn-ink)] text-pn-bg",
    outline: "[--button:var(--pn-ink)] text-pn-ink",
  },
};

// Hover: solid fades its background to 90%, outline tints its background by 10%.
const buttonFill = {
  solid:
    "border-transparent bg-[color:var(--button)] hover:bg-[color-mix(in_srgb,var(--button)_90%,transparent)]",
  outline:
    "border-[color:var(--button)] hover:bg-[color-mix(in_srgb,var(--button)_10%,transparent)]",
};

const buttonSize = {
  sm: "py-1 px-2 text-sm",
  md: "py-1.5 px-3.5 text-base",
  lg: "py-3 px-6 text-lg",
  cta: "gap-2 py-2 px-4 text-[1.125rem] leading-[1.625rem] home-stack:text-[1rem] home-stack:leading-[1.5rem]",
  hero: "gap-[0.625rem] py-2 px-4 text-[1.5rem] leading-[1.6875rem] home-tablet:text-[1.125rem] home-stack:gap-2 home-stack:px-3 home-stack:text-[1rem]",
};

function buttonClasses({
  className,
  variant = "blue",
  size = "md",
  outline = false,
  rounding = "xl",
}: ButtonStyleProps) {
  const style = outline ? "outline" : "solid";

  return cn(
    buttonVariant[variant][style],
    buttonSize[size],
    "border-2 transition-colors duration-200",
    buttonFill[style],
    rounding === "base"
      ? "rounded-[var(--pn-radius-button)]"
      : `rounded-${rounding}`,
    className
  );
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, outline, rounding, ...props }, ref) => (
    <button
      className={buttonClasses({ className, variant, size, outline, rounding })}
      ref={ref}
      {...props}
    />
  )
);

Button.displayName = "Button";

/** A link that looks like a button. Use Button for actions, this for navigation. */
export function ButtonLink({
  className,
  variant = "red",
  size = "cta",
  outline,
  rounding = "base",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={buttonClasses({
        className: cn("inline-flex items-center justify-center", className),
        variant,
        size,
        outline,
        rounding,
      })}
      {...props}
    />
  );
}

export default Button;
