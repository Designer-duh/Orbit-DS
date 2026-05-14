import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import AspectRatioDemo from '../../examples/aspect-ratio-demo'

const meta: Meta<typeof AspectRatioDemo> = {
  title: 'Components/AspectRatio',
  component: AspectRatioDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof AspectRatioDemo>

export const Default: Story = {}
