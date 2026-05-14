import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormRhfPassword from '../../examples/form-rhf-password'

const meta: Meta<typeof FormRhfPassword> = {
  title: 'Components/Form/React Hook Form',
  component: FormRhfPassword,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormRhfPassword>

export const Password: Story = {}
