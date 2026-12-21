import React from "react";
import Link from "next/link";
import { cn } from "@/libs/utils";

const CtaPrimary = ({
  children,
  href,
  className,
  wrapperClassName,
  variant = "primary",
  ...rest
}: ButtonProps) => {
  // Determine if the link is internal (starts with "/" or "#")
  const isInternal = href.startsWith("/") || href.startsWith("#");

  const classes = cn(
    "relative z-10 flex items-center justify-center gap-2 bg-cta-primary",
    "py-4 px-8 md:py-4 md:px-12 cursor-pointer rounded-[12px]",
    "font-medium text-secondary text-base",
    "transition duration-300 ease-in-out",
    "hover:bg-cta-primary-hover",
    className,
  );

  const textClasses = cn(
    "group inline-flex items-center gap-2 cursor-pointer",
    "font-medium text-sm text-secondary",
    "transition-[color,transform] duration-300 ease-in-out",
    "hover:text-quaternary active:scale-95",
    className,
  );

  const finalClasses = variant === "text" ? textClasses : classes;

  return (
    <>
      <div className={cn("inline-block", wrapperClassName)}>
        {isInternal ? (
          <Link href={href} className={finalClasses} {...rest}>
            {children}
          </Link>
        ) : (
          <a href={href} className={finalClasses} {...rest}>
            {children}
          </a>
        )}
      </div>
    </>
  );
};

export default CtaPrimary;

type ButtonProps = {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "text";
  className?: string;
  wrapperClassName?: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;

{
  /* <CtaPrimary href="/services">Our Services</CtaPrimary>
<CtaPrimary href="#contact">Book Your Visit</CtaPrimary>
<CtaPrimary href={`tel:${data.heroPhone}`}>Call Us</CtaPrimary> */
}
