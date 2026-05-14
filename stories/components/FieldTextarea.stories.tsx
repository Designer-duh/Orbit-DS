import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FieldTextarea from '../../examples/field-textarea'

const meta: Meta<typeof FieldTextarea> = {
  title: 'Components/Field',
  component: FieldTextarea,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FieldTextarea>

export const Textarea: Story = {}
