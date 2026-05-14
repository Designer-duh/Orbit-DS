import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import KbdGroup from '../../examples/kbd-group'

const meta: Meta<typeof KbdGroup> = {
  title: 'Components/Kbd',
  component: KbdGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof KbdGroup>

export const Group: Story = {}
