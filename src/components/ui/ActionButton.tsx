import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export const ActionButton = ({
  text,
  href,
}: {
  text: string;
  href: string;
}) => {
  return (
    <Link
      href={href}
      className="bg-foreground text-background py-1 pr-1 pl-6 my-1 rounded-full flex items-center gap-3 "
    >
      <span>{text}</span>
      <div className="aspect-square bg-background w-9 h-9 rounded-full text-foreground p-2">
        <FontAwesomeIcon icon={faArrowRight} />
      </div>
    </Link>
  );
};
