import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonGroupNested from '../../examples/button-group-nested'

const meta: Meta<typeof ButtonGroupNested> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroupNested,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonGroupNested>

export const Nested: Story = {}
