import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SpinnerBadge from '../../examples/spinner-badge'

const meta: Meta<typeof SpinnerBadge> = {
  title: 'Components/Spinner',
  component: SpinnerBadge,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SpinnerBadge>

export const Badge: Story = {}
