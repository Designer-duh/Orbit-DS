import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormTanstackCheckbox from '../../examples/form-tanstack-checkbox'

const meta: Meta<typeof FormTanstackCheckbox> = {
  title: 'Components/Form/TanStack',
  component: FormTanstackCheckbox,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormTanstackCheckbox>

export const Checkbox: Story = {}
