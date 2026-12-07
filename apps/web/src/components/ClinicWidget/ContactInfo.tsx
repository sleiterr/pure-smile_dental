import { CLINIC_INFO_QUERY_RESULT } from "@/sanity/types";
import { clsx } from "clsx";
import { MoveRight, Phone, Mail } from "lucide-react";

const formaPhone = (phone: string) =>
  phone
    .replace("+45", "")
    .replace(/(\d{2})(?=\d)/g, "$1 ")
    .trim();

const ContactInfo = ({ clinic }: ContactInfoProps) => {
  const { name, address, phone, email, mapsUrl } = clinic;

  return (
    <>
      <div>
        <p className="font-semibold text-white/60 text-xs uppercase tracking-wider ">
          Contact
        </p>
        {name && (
          <h4 className="font-heading font-semibold text-2xl text-secondary mt-2.25 w-35">
            {name}
          </h4>
        )}
        {address && (
          <address className="font-normal text-base text-white/80 whitespace-pre-line not-italic mt-4 w-40">
            {address}
          </address>
        )}
        {mapsUrl && (
          <a
            className={clsx(
              "font-medium text-sm text-secondary",
              "mt-2 inline-flex items-center gap-2",
              "transition-colors hover:text-quaternary",
            )}
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Find us on Google Maps
            <MoveRight className="size-4" />
          </a>
        )}
      </div>
      <div className="mt-auto pt-6 grid gap-3 sm:grid-cols-2">
        {phone && (
          <a className="flex items-center gap-3 group" href={`tel:${phone}`}>
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/12 text-quaternary">
              <Phone className="size-5" />
            </span>
            <div className="flex flex-col">
              <p className="font-normal text-white/55 text-[10px]">Call Us</p>
              <p
                className={clsx(
                  "font-normal text-secondary text-sm",
                  "group-hover:text-quaternary transition-colors",
                )}
              >
                {formaPhone(phone)}
              </p>
            </div>
          </a>
        )}
        <a
          href={`mailto:${email}`}
          className={clsx(
            "flex items-center gap-3 group",
            "transition-colors hover:text-quaternary",
          )}
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/12 text-quaternary">
            <Mail className="size-5" />
          </span>
          <div className="flex flex-col">
            <p className="font-normal text-white/55 text-[10px]">Email</p>
            <p
              className={clsx(
                "font-normal text-secondary text-sm",
                "group-hover:text-quaternary transition-colors",
              )}
            >
              Write to Us
            </p>
          </div>
        </a>
      </div>
    </>
  );
};

export default ContactInfo;

type ContactInfoProps = {
  clinic: NonNullable<CLINIC_INFO_QUERY_RESULT>;
};
