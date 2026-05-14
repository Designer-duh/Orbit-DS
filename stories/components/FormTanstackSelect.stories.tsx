import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormTanstackSelect from '../../examples/form-tanstack-select'

const meta: Meta<typeof FormTanstackSelect> = {
  title: 'Components/Form/TanStack',
  component: FormTanstackSelect,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormTanstackSelect>

export const Select: Story = {}
