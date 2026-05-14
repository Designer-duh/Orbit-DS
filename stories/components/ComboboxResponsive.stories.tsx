import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ComboboxResponsive from '../../examples/combobox-responsive'

const meta: Meta<typeof ComboboxResponsive> = {
  title: 'Components/Combobox',
  component: ComboboxResponsive,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ComboboxResponsive>

export const Responsive: Story = {}
