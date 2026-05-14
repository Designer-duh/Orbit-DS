import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormRhfTextarea from '../../examples/form-rhf-textarea'

const meta: Meta<typeof FormRhfTextarea> = {
  title: 'Components/Form/React Hook Form',
  component: FormRhfTextarea,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormRhfTextarea>

export const Textarea: Story = {}
