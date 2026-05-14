import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonGroupSplit from '../../examples/button-group-split'

const meta: Meta<typeof ButtonGroupSplit> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroupSplit,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonGroupSplit>

export const Split: Story = {}
