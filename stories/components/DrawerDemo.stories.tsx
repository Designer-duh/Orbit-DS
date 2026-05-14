import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import DrawerDemo from '../../examples/drawer-demo'

const meta: Meta<typeof DrawerDemo> = {
  title: 'Components/Drawer',
  component: DrawerDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof DrawerDemo>

export const Default: Story = {}
