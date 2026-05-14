import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ComboboxDemo from '../../examples/combobox-demo'

const meta: Meta<typeof ComboboxDemo> = {
  title: 'Components/Combobox',
  component: ComboboxDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ComboboxDemo>

export const Default: Story = {}
