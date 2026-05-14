import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CheckboxDisabled from '../../examples/checkbox-disabled'

const meta: Meta<typeof CheckboxDisabled> = {
  title: 'Components/Checkbox',
  component: CheckboxDisabled,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CheckboxDisabled>

export const Disabled: Story = {}
