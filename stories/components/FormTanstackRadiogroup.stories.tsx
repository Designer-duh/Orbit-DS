import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormTanstackRadiogroup from '../../examples/form-tanstack-radiogroup'

const meta: Meta<typeof FormTanstackRadiogroup> = {
  title: 'Components/Form/TanStack',
  component: FormTanstackRadiogroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormTanstackRadiogroup>

export const Radiogroup: Story = {}
