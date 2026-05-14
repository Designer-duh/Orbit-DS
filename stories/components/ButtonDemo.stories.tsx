import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonDemo from '../../examples/button-demo'

const meta: Meta<typeof ButtonDemo> = {
  title: 'Components/Button',
  component: ButtonDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonDemo>

export const Default: Story = {}
