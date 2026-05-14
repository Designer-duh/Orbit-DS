import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SelectScrollable from '../../examples/select-scrollable'

const meta: Meta<typeof SelectScrollable> = {
  title: 'Components/Select',
  component: SelectScrollable,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SelectScrollable>

export const Scrollable: Story = {}
