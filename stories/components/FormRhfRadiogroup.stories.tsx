import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormRhfRadiogroup from '../../examples/form-rhf-radiogroup'

const meta: Meta<typeof FormRhfRadiogroup> = {
  title: 'Components/Form/React Hook Form',
  component: FormRhfRadiogroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormRhfRadiogroup>

export const Radiogroup: Story = {}
