import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputGroupText from '../../examples/input-group-text'

const meta: Meta<typeof InputGroupText> = {
  title: 'Components/InputGroup',
  component: InputGroupText,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputGroupText>

export const Text: Story = {}
