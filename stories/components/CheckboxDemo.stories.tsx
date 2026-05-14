import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CheckboxDemo from '../../examples/checkbox-demo'

const meta: Meta<typeof CheckboxDemo> = {
  title: 'Components/Checkbox',
  component: CheckboxDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CheckboxDemo>

export const Default: Story = {}
