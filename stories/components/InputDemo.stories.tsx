import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputDemo from '../../examples/input-demo'

const meta: Meta<typeof InputDemo> = {
  title: 'Components/Input',
  component: InputDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputDemo>

export const Default: Story = {}
