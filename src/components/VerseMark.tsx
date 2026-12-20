import { cn } from "@/lib/utils";

/**
 * One vector drawing serves as the website's favicon and its in-page brand mark.
 * Keep this path synchronized with index.html and the README.
 */
export function VerseMark({ className }: { className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/verse-feather.svg`}
      alt=""
      aria-hidden="true"
      width={40}
      height={40}
      className={cn("h-10 w-10 shrink-0 object-contain", className)}
    />
  );
}
