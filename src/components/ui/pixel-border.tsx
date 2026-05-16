import * as React from "react"
import { cn } from "@/lib/utils"

interface PixelBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  variant?: "single" | "double"
}

/**
 * NES-style pixel border wrapper component
 * - "single": Simple pixel border with shadow
 * - "double": Classic NES dialog box with double border
 */
function PixelBorder({
  children,
  className,
  variant = "single",
  ...props
}: PixelBorderProps) {
  if (variant === "double") {
    return (
      <div
        className={cn(
          "relative border-4 border-foreground bg-card p-1",
          className
        )}
        {...props}
      >
        <div className="border-4 border-foreground p-4">
          {children}
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        "border-2 border-border bg-card shadow-[4px_4px_0_0_var(--border)] p-4",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export { PixelBorder }
