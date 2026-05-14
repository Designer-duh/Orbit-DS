import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FieldInput from '../../examples/field-input'

const meta: Meta<typeof FieldInput> = {
  title: 'Components/Field',
  component: FieldInput,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FieldInput>

export const Input: Story = {}
