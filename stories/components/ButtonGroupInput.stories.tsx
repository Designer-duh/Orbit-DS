import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonGroupInput from '../../examples/button-group-input'

const meta: Meta<typeof ButtonGroupInput> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroupInput,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonGroupInput>

export const Input: Story = {}
