import { clsx } from "clsx";
import Link from "next/link";

// Navigation links for the header menu
const NAV_LINKS = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#teams", label: "Teams" },
  { href: "/#patient", label: "Patient Care" },
];

const linkBase = clsx(
  "relative cursor-pointer font-normal text-senary text-2xl md:text-xl xl:text-base tracking-wide",
  "transition-colors duration-300 hover:text-quaternary",

  // Underline effect for the link on hover using pseudo-elements
  "after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full",
  "after:origin-left after:scale-x-0 after:bg-quaternary",
  "after:transition-transform after:duration-300 hover:after:scale-x-100",
);

const NavMenu = ({ handleLinkClick }: NavMenuProps) => {
  return (
    <div className="mt-12 ml-4 md:mt-0 md:ml-0">
      <ul className="flex flex-col md:flex-row md:flex-wrap items-start md:items-center gap-6 md:gap-8 w-30 md:w-auto">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={linkBase}
              onClick={handleLinkClick}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavMenu;

type NavMenuProps = {
  handleLinkClick: () => void;
};
