import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import LabelDemo from '../../examples/label-demo'

const meta: Meta<typeof LabelDemo> = {
  title: 'Components/Label',
  component: LabelDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof LabelDemo>

export const Default: Story = {}
