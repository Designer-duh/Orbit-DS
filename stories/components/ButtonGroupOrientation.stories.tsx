import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonGroupOrientation from '../../examples/button-group-orientation'

const meta: Meta<typeof ButtonGroupOrientation> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroupOrientation,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonGroupOrientation>

export const Orientation: Story = {}
