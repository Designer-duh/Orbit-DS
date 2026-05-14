import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonGroupInputGroup from '../../examples/button-group-input-group'

const meta: Meta<typeof ButtonGroupInputGroup> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroupInputGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonGroupInputGroup>

export const InputGroup: Story = {}
