import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormNextComplex from '../../examples/form-next-complex'

const meta: Meta<typeof FormNextComplex> = {
  title: 'Components/Form/Next',
  component: FormNextComplex,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormNextComplex>

export const NextComplex: Story = {}
