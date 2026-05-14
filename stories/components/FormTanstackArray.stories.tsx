import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormTanstackArray from '../../examples/form-tanstack-array'

const meta: Meta<typeof FormTanstackArray> = {
  title: 'Components/Form/TanStack',
  component: FormTanstackArray,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormTanstackArray>

export const Array: Story = {}
