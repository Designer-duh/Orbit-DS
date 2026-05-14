import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import RadioGroupDemo from '../../examples/radio-group-demo'

const meta: Meta<typeof RadioGroupDemo> = {
  title: 'Components/RadioGroup',
  component: RadioGroupDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof RadioGroupDemo>

export const Default: Story = {}
