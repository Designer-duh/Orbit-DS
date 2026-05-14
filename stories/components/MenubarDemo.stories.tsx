import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import MenubarDemo from '../../examples/menubar-demo'

const meta: Meta<typeof MenubarDemo> = {
  title: 'Components/Menubar',
  component: MenubarDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof MenubarDemo>

export const Default: Story = {}
