import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ToggleSm from '../../examples/toggle-sm'

const meta: Meta<typeof ToggleSm> = {
  title: 'Components/Toggle',
  component: ToggleSm,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ToggleSm>

export const Sm: Story = {}
