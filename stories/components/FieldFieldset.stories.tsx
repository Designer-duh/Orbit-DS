import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FieldFieldset from '../../examples/field-fieldset'

const meta: Meta<typeof FieldFieldset> = {
  title: 'Components/Field',
  component: FieldFieldset,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FieldFieldset>

export const Fieldset: Story = {}
