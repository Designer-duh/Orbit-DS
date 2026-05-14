import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonGroupSeparator from '../../examples/button-group-separator'

const meta: Meta<typeof ButtonGroupSeparator> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroupSeparator,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonGroupSeparator>

export const Separator: Story = {}
