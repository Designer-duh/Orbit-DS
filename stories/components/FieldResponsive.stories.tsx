import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FieldResponsive from '../../examples/field-responsive'

const meta: Meta<typeof FieldResponsive> = {
  title: 'Components/Field',
  component: FieldResponsive,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FieldResponsive>

export const Responsive: Story = {}
