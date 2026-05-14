import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TextareaWithLabel from '../../examples/textarea-with-label'

const meta: Meta<typeof TextareaWithLabel> = {
  title: 'Components/Textarea',
  component: TextareaWithLabel,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TextareaWithLabel>

export const WithLabel: Story = {}
