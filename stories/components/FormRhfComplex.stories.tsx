import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormRhfComplex from '../../examples/form-rhf-complex'

const meta: Meta<typeof FormRhfComplex> = {
  title: 'Components/Form/React Hook Form',
  component: FormRhfComplex,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormRhfComplex>

export const Complex: Story = {}
