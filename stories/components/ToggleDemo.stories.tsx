import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ToggleDemo from '../../examples/toggle-demo'

const meta: Meta<typeof ToggleDemo> = {
  title: 'Components/Toggle',
  component: ToggleDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ToggleDemo>

export const Default: Story = {}
