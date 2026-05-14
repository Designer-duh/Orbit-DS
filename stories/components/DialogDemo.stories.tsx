import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import DialogDemo from '../../examples/dialog-demo'

const meta: Meta<typeof DialogDemo> = {
  title: 'Components/Dialog',
  component: DialogDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof DialogDemo>

export const Default: Story = {}
