import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormTanstackDemo from '../../examples/form-tanstack-demo'

const meta: Meta<typeof FormTanstackDemo> = {
  title: 'Components/Form/TanStack',
  component: FormTanstackDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormTanstackDemo>

export const Default: Story = {}
