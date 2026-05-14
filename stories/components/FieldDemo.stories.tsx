import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FieldDemo from '../../examples/field-demo'

const meta: Meta<typeof FieldDemo> = {
  title: 'Components/Field',
  component: FieldDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FieldDemo>

export const Default: Story = {}
