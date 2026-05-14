import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormRhfSelect from '../../examples/form-rhf-select'

const meta: Meta<typeof FormRhfSelect> = {
  title: 'Components/Form/React Hook Form',
  component: FormRhfSelect,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormRhfSelect>

export const Select: Story = {}
