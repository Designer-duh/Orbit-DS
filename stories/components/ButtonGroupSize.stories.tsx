import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonGroupSize from '../../examples/button-group-size'

const meta: Meta<typeof ButtonGroupSize> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroupSize,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonGroupSize>

export const Size: Story = {}
