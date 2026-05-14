import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import KbdTooltip from '../../examples/kbd-tooltip'

const meta: Meta<typeof KbdTooltip> = {
  title: 'Components/Kbd',
  component: KbdTooltip,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof KbdTooltip>

export const Tooltip: Story = {}
