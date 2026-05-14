import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import EmptyInputGroup from '../../examples/empty-input-group'

const meta: Meta<typeof EmptyInputGroup> = {
  title: 'Components/Empty',
  component: EmptyInputGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof EmptyInputGroup>

export const InputGroup: Story = {}
