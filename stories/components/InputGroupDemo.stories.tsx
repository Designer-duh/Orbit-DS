import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputGroupDemo from '../../examples/input-group-demo'

const meta: Meta<typeof InputGroupDemo> = {
  title: 'Components/InputGroup',
  component: InputGroupDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputGroupDemo>

export const Default: Story = {}
