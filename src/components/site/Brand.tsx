import logo from "@/assets/questora-logo.png.asset.json";
import { cn } from "@/lib/utils";

export function Brand({ size = "lg", className }: { size?: "lg" | "sm"; className?: string }) {
  const big = size === "lg";
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <img
        src={logo.url}
        alt=""
        width={big ? 44 : 30}
        height={big ? 44 : 30}
        className={big ? "size-11" : "size-[30px]"}
      />
      <span className="flex flex-col leading-none">
        <span className={cn("font-medium text-navy", big ? "text-[28px] sm:text-[34px]" : "text-2xl")}>
          <span className="font-light text-brand">Quest</span>ora
        </span>
        {big && (
          <span className="mt-1 text-[9px] font-semibold tracking-[0.22em] text-muted-foreground sm:text-[10px]">
            FIND WHAT MATTERS.
          </span>
        )}
      </span>
    </span>
  );
}
