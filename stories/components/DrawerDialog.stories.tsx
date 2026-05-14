import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import DrawerDialog from '../../examples/drawer-dialog'

const meta: Meta<typeof DrawerDialog> = {
  title: 'Components/Drawer',
  component: DrawerDialog,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof DrawerDialog>

export const Dialog: Story = {}
