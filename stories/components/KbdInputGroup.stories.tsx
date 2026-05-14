import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import KbdInputGroup from '../../examples/kbd-input-group'

const meta: Meta<typeof KbdInputGroup> = {
  title: 'Components/Kbd',
  component: KbdInputGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof KbdInputGroup>

export const InputGroup: Story = {}
