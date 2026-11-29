import type { ComponentProps } from 'react'

import { cn } from '#utils'

const skeletonShapes = {
  rect: 'h-24 w-full',
  text: 'h-4 w-full',
  circle: 'size-10 rounded-full',
} as const

type SkeletonProps = Omit<ComponentProps<'div'>, 'aria-hidden'> & {
  shape?: keyof typeof skeletonShapes
}

function Skeleton({ className, shape = 'rect', ...props }: SkeletonProps) {
  return (
    <div
      {...props}
      aria-hidden="true"
      data-slot="skeleton"
      className={cn(
        'animate-pulse bg-muted motion-reduce:animate-none',
        skeletonShapes[shape],
        className,
      )}
    />
  )
}

export { Skeleton }
