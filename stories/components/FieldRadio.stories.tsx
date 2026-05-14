import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FieldRadio from '../../examples/field-radio'

const meta: Meta<typeof FieldRadio> = {
  title: 'Components/Field',
  component: FieldRadio,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FieldRadio>

export const Radio: Story = {}
