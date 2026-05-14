import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import DialogCloseButton from '../../examples/dialog-close-button'

const meta: Meta<typeof DialogCloseButton> = {
  title: 'Components/Dialog',
  component: DialogCloseButton,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof DialogCloseButton>

export const CloseButton: Story = {}
