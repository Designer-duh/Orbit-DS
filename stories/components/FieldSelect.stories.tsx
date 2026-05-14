import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FieldSelect from '../../examples/field-select'

const meta: Meta<typeof FieldSelect> = {
  title: 'Components/Field',
  component: FieldSelect,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FieldSelect>

export const Select: Story = {}
