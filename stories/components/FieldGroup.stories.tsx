import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FieldGroup from '../../examples/field-group'

const meta: Meta<typeof FieldGroup> = {
  title: 'Components/Field',
  component: FieldGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FieldGroup>

export const Group: Story = {}
