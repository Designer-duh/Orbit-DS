import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormRhfDemo from '../../examples/form-rhf-demo'

const meta: Meta<typeof FormRhfDemo> = {
  title: 'Components/Form/React Hook Form',
  component: FormRhfDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormRhfDemo>

export const Default: Story = {}
