import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormTanstackTextarea from '../../examples/form-tanstack-textarea'

const meta: Meta<typeof FormTanstackTextarea> = {
  title: 'Components/Form/TanStack',
  component: FormTanstackTextarea,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormTanstackTextarea>

export const Textarea: Story = {}
