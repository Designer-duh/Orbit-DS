import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputGroupButton from '../../examples/input-group-button'

const meta: Meta<typeof InputGroupButton> = {
  title: 'Components/InputGroup',
  component: InputGroupButton,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputGroupButton>

export const Button: Story = {}
