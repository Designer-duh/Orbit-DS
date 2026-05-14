import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FieldCheckbox from '../../examples/field-checkbox'

const meta: Meta<typeof FieldCheckbox> = {
  title: 'Components/Field',
  component: FieldCheckbox,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FieldCheckbox>

export const Checkbox: Story = {}
