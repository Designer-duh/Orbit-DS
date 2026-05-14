import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TextareaWithButton from '../../examples/textarea-with-button'

const meta: Meta<typeof TextareaWithButton> = {
  title: 'Components/Textarea',
  component: TextareaWithButton,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TextareaWithButton>

export const WithButton: Story = {}
