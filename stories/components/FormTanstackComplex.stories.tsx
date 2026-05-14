import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormTanstackComplex from '../../examples/form-tanstack-complex'

const meta: Meta<typeof FormTanstackComplex> = {
  title: 'Components/Form/TanStack',
  component: FormTanstackComplex,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormTanstackComplex>

export const Complex: Story = {}
