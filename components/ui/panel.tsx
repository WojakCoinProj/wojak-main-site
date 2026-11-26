import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * The standard content container: a soft white card with a tinted shadow and an
 * optional label row. Replaces the old terminal window chrome.
 */
export function Panel({
  title,
  headerRight,
  emphasis = false,
  lift = false,
  className,
  bodyClassName,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  title?: React.ReactNode
  headerRight?: React.ReactNode
  /** Ring the card in brand green — use for the one thing that matters most. */
  emphasis?: boolean
  /** Raise slightly on hover; for cards that link somewhere. */
  lift?: boolean
  bodyClassName?: string
}) {
  return (
    <div
      className={cn(
        "panel overflow-hidden",
        emphasis && "border-primary/40 ring-1 ring-primary/20",
        lift && "panel-lift",
        className,
      )}
      {...props}
    >
      {title || headerRight ? (
        <div className="flex items-center gap-3 border-b border-border/70 bg-muted/40 px-5 py-3">
          {title ? (
            <span className="truncate text-sm font-bold text-foreground">{title}</span>
          ) : null}
          {headerRight ? (
            <span className="ml-auto shrink-0 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {headerRight}
            </span>
          ) : null}
        </div>
      ) : null}
      <div className={cn("p-5 sm:p-6", bodyClassName)}>{children}</div>
    </div>
  )
}

/** Small pill used above a heading, or standalone as a status chip. */
export function Chip({
  tone = "brand",
  className,
  children,
}: {
  tone?: "brand" | "accent" | "neutral"
  className?: string
  children: React.ReactNode
}) {
  return (
    <span
      className={cn(
        "chip",
        tone === "accent" && "chip-accent",
        tone === "neutral" && "bg-muted text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Section heading: optional pill eyebrow + a big rounded display title. */
export function SectionHeading({
  kicker,
  title,
  as: Tag = "h2",
  align = "center",
  id,
  className,
  titleClassName,
}: {
  kicker?: React.ReactNode
  title: React.ReactNode
  as?: React.ElementType
  align?: "center" | "left"
  id?: string
  className?: string
  titleClassName?: string
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {kicker ? (
        <div className={cn("mb-4 flex", align === "center" && "justify-center")}>
          <Chip>{kicker}</Chip>
        </div>
      ) : null}
      <Tag
        id={id}
        className={cn(
          "font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground md:text-5xl",
          titleClassName,
        )}
      >
        {title}
      </Tag>
    </div>
  )
}

/** Plain hairline divider. */
export function Divider({ className }: { className?: string }) {
  return <hr className={cn("border-0 border-t border-border", className)} aria-hidden />
}
