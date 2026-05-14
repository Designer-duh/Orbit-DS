import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import AlertDialogDemo from '../../examples/alert-dialog-demo'

const meta: Meta<typeof AlertDialogDemo> = {
  title: 'Components/AlertDialog',
  component: AlertDialogDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof AlertDialogDemo>

export const Default: Story = {}
