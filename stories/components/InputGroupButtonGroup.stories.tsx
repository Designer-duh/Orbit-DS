import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputGroupButtonGroup from '../../examples/input-group-button-group'

const meta: Meta<typeof InputGroupButtonGroup> = {
  title: 'Components/InputGroup',
  component: InputGroupButtonGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputGroupButtonGroup>

export const ButtonGroup: Story = {}
