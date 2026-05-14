import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SwitchDemo from '../../examples/switch-demo'

const meta: Meta<typeof SwitchDemo> = {
  title: 'Components/Switch',
  component: SwitchDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SwitchDemo>

export const Default: Story = {}
