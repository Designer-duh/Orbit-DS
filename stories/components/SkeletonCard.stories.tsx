import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SkeletonCard from '../../examples/skeleton-card'

const meta: Meta<typeof SkeletonCard> = {
  title: 'Components/Skeleton',
  component: SkeletonCard,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SkeletonCard>

export const Card: Story = {}
