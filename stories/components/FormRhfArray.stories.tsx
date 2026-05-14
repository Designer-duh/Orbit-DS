import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormRhfArray from '../../examples/form-rhf-array'

const meta: Meta<typeof FormRhfArray> = {
  title: 'Components/Form/React Hook Form',
  component: FormRhfArray,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormRhfArray>

export const Array: Story = {}
