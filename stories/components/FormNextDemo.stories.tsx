import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FormNextDemo from '../../examples/form-next-demo'

const meta: Meta<typeof FormNextDemo> = {
  title: 'Components/Form/Next',
  component: FormNextDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormNextDemo>

export const NextDemo: Story = {}
