import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden border-2 px-2 py-0.5 text-[10px] font-medium whitespace-nowrap uppercase tracking-wider focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground border-primary shadow-[2px_2px_0_0_var(--foreground)] [a]:hover:bg-primary/80",
        secondary:
          "bg-secondary text-secondary-foreground border-secondary shadow-[2px_2px_0_0_var(--foreground)] [a]:hover:bg-secondary/80",
        destructive:
          "bg-destructive text-primary-foreground border-destructive shadow-[2px_2px_0_0_var(--foreground)] [a]:hover:bg-destructive/80",
        outline:
          "border-border text-foreground shadow-[2px_2px_0_0_var(--border)] [a]:hover:bg-muted",
        ghost:
          "border-transparent hover:bg-muted hover:border-border",
        link: "text-primary underline-offset-4 hover:underline border-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
