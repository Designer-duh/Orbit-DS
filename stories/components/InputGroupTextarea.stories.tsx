import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputGroupTextarea from '../../examples/input-group-textarea'

const meta: Meta<typeof InputGroupTextarea> = {
  title: 'Components/InputGroup',
  component: InputGroupTextarea,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputGroupTextarea>

export const Textarea: Story = {}
