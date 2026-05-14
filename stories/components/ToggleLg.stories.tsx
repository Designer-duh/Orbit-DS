import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ToggleLg from '../../examples/toggle-lg'

const meta: Meta<typeof ToggleLg> = {
  title: 'Components/Toggle',
  component: ToggleLg,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ToggleLg>

export const Lg: Story = {}
