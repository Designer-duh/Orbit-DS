import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import EmptyDemo from '../../examples/empty-demo'

const meta: Meta<typeof EmptyDemo> = {
  title: 'Components/Empty',
  component: EmptyDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof EmptyDemo>

export const Default: Story = {}
