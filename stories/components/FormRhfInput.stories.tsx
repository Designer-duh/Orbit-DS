import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormRhfInput from '../../examples/form-rhf-input'

const meta: Meta<typeof FormRhfInput> = {
  title: 'Components/Form/React Hook Form',
  component: FormRhfInput,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormRhfInput>

export const Input: Story = {}
