import type { Meta, StoryObj } from '@storybook/react-vite'

import { Panel } from '#components/panel'
import { Skeleton } from '#components/skeleton'
import { inDarkMode } from '#storybook-utils'

const meta = {
  component: Skeleton,
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Rectangle: Story = {
  name: 'a rectangle skeleton fills its container.',
  args: { shape: 'rect', className: 'w-48' },
}

export const TextLine: Story = {
  name: 'a text skeleton uses a short line height.',
  args: { shape: 'text', className: 'w-48' },
}

export const Circle: Story = {
  name: 'a circular skeleton keeps equal width and height.',
  args: { shape: 'circle' },
}

export const StatusPanel: Story = {
  name: 'a loading panel combines text, chart, and circular placeholders.',
  render: () => (
    <Panel className="w-[min(100%,48rem)]" padding="md">
      <div className="grid gap-4">
        <div className="flex items-center gap-3">
          <Skeleton shape="circle" />
          <div className="grid flex-1 gap-2">
            <Skeleton shape="text" className="w-40" />
            <Skeleton shape="text" className="w-72" />
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <Panel padding="md">
            <div className="grid gap-3">
              <Skeleton shape="text" className="w-1/2" />
              <Skeleton shape="rect" className="h-24" />
              <Skeleton shape="text" className="w-3/4" />
            </div>
          </Panel>
          <Panel padding="md">
            <div className="grid gap-3">
              <Skeleton shape="text" className="w-1/2" />
              <Skeleton shape="rect" className="h-24" />
              <Skeleton shape="text" className="w-3/4" />
            </div>
          </Panel>
        </div>
      </div>
    </Panel>
  ),
}

export const RectangleDark: Story = inDarkMode(
  Rectangle,
  'a rectangle skeleton uses the muted color in dark mode.',
)

export const TextLineDark: Story = inDarkMode(
  TextLine,
  'a text skeleton uses the muted color in dark mode.',
)

export const CircleDark: Story = inDarkMode(
  Circle,
  'a circular skeleton uses the muted color in dark mode.',
)

export const StatusPanelDark: Story = inDarkMode(
  StatusPanel,
  'a loading panel combines placeholders in dark mode.',
)
