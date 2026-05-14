import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputGroupLabel from '../../examples/input-group-label'

const meta: Meta<typeof InputGroupLabel> = {
  title: 'Components/InputGroup',
  component: InputGroupLabel,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputGroupLabel>

export const Label: Story = {}
