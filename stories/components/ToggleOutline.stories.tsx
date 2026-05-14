import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ToggleOutline from '../../examples/toggle-outline'

const meta: Meta<typeof ToggleOutline> = {
  title: 'Components/Toggle',
  component: ToggleOutline,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ToggleOutline>

export const Outline: Story = {}
