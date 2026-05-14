import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SelectDemo from '../../examples/select-demo'

const meta: Meta<typeof SelectDemo> = {
  title: 'Components/Select',
  component: SelectDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SelectDemo>

export const Default: Story = {}
