import '#storybook.css'

import { Skeleton } from '@fohte/ui/skeleton'
import { act, type ComponentProps } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, expect, it } from 'vitest'

Reflect.set(globalThis, 'IS_REACT_ACT_ENVIRONMENT', true)

const roots: Root[] = []
const mountNodes: HTMLDivElement[] = []

afterEach(() => {
  act(() => {
    roots.forEach((root) => {
      root.unmount()
    })
  })
  mountNodes.forEach((node) => {
    node.remove()
  })
  roots.length = 0
  mountNodes.length = 0
})

function renderSkeleton(props: ComponentProps<typeof Skeleton>) {
  const mountNode = document.createElement('div')
  document.body.appendChild(mountNode)
  const root = createRoot(mountNode)
  roots.push(root)
  mountNodes.push(mountNode)

  act(() => {
    root.render(<Skeleton {...props} />)
  })

  return mountNode
}

function getSkeletonOutput(mountNode: HTMLDivElement) {
  const skeleton = mountNode.querySelector<HTMLElement>(
    '[data-slot="skeleton"]',
  )

  return {
    ariaHidden: skeleton?.getAttribute('aria-hidden') ?? null,
    slot: skeleton?.getAttribute('data-slot') ?? null,
    className: skeleton?.getAttribute('class') ?? null,
  }
}

it('renders an accessible animated rectangle with the muted token color', () => {
  const mountNode = renderSkeleton({ className: 'w-48' })

  expect(getSkeletonOutput(mountNode)).toEqual({
    ariaHidden: 'true',
    slot: 'skeleton',
    className: 'animate-pulse bg-muted motion-reduce:animate-none h-24 w-48',
  })
})

it('renders a circular placeholder with equal dimensions', () => {
  const mountNode = renderSkeleton({ shape: 'circle' })

  expect(getSkeletonOutput(mountNode)).toEqual({
    ariaHidden: 'true',
    slot: 'skeleton',
    className:
      'animate-pulse bg-muted motion-reduce:animate-none size-10 rounded-full',
  })
})
