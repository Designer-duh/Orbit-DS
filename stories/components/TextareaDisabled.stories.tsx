import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TextareaDisabled from '../../examples/textarea-disabled'

const meta: Meta<typeof TextareaDisabled> = {
  title: 'Components/Textarea',
  component: TextareaDisabled,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TextareaDisabled>

export const Disabled: Story = {}
