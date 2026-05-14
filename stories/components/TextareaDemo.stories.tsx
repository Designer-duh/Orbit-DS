import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TextareaDemo from '../../examples/textarea-demo'

const meta: Meta<typeof TextareaDemo> = {
  title: 'Components/Textarea',
  component: TextareaDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TextareaDemo>

export const Default: Story = {}
