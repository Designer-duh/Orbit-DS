import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FieldSwitch from '../../examples/field-switch'

const meta: Meta<typeof FieldSwitch> = {
  title: 'Components/Field',
  component: FieldSwitch,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FieldSwitch>

export const Switch: Story = {}
