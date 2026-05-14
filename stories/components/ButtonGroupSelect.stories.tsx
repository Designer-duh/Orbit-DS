import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonGroupSelect from '../../examples/button-group-select'

const meta: Meta<typeof ButtonGroupSelect> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroupSelect,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonGroupSelect>

export const Select: Story = {}
