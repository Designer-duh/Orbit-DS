import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import AlertDestructive from '../../examples/alert-destructive'

const meta: Meta<typeof AlertDestructive> = {
  title: 'Components/Alert',
  component: AlertDestructive,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof AlertDestructive>

export const Destructive: Story = {}
