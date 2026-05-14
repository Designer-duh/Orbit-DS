import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SkeletonDemo from '../../examples/skeleton-demo'

const meta: Meta<typeof SkeletonDemo> = {
  title: 'Components/Skeleton',
  component: SkeletonDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SkeletonDemo>

export const Default: Story = {}
