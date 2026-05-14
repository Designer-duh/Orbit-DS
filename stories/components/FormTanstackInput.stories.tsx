import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormTanstackInput from '../../examples/form-tanstack-input'

const meta: Meta<typeof FormTanstackInput> = {
  title: 'Components/Form/TanStack',
  component: FormTanstackInput,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormTanstackInput>

export const Input: Story = {}
