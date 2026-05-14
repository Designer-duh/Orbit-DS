import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormTanstackSwitch from '../../examples/form-tanstack-switch'

const meta: Meta<typeof FormTanstackSwitch> = {
  title: 'Components/Form/TanStack',
  component: FormTanstackSwitch,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormTanstackSwitch>

export const Switch: Story = {}
