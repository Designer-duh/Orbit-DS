import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TextareaWithText from '../../examples/textarea-with-text'

const meta: Meta<typeof TextareaWithText> = {
  title: 'Components/Textarea',
  component: TextareaWithText,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TextareaWithText>

export const WithText: Story = {}
