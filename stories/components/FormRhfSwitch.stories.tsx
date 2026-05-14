import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormRhfSwitch from '../../examples/form-rhf-switch'

const meta: Meta<typeof FormRhfSwitch> = {
  title: 'Components/Form/React Hook Form',
  component: FormRhfSwitch,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormRhfSwitch>

export const Switch: Story = {}
