import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import EmptyBackground from '../../examples/empty-background'

const meta: Meta<typeof EmptyBackground> = {
  title: 'Components/Empty',
  component: EmptyBackground,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof EmptyBackground>

export const Background: Story = {}
