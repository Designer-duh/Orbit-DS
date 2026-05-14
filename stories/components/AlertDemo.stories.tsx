import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import AlertDemo from '../../examples/alert-demo'

const meta: Meta<typeof AlertDemo> = {
  title: 'Components/Alert',
  component: AlertDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof AlertDemo>

export const Default: Story = {}
