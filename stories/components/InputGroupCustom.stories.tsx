import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputGroupCustom from '../../examples/input-group-custom'

const meta: Meta<typeof InputGroupCustom> = {
  title: 'Components/InputGroup',
  component: InputGroupCustom,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputGroupCustom>

export const Custom: Story = {}
