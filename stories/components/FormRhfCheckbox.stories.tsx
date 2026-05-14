import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormRhfCheckbox from '../../examples/form-rhf-checkbox'

const meta: Meta<typeof FormRhfCheckbox> = {
  title: 'Components/Form/React Hook Form',
  component: FormRhfCheckbox,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormRhfCheckbox>

export const Checkbox: Story = {}
