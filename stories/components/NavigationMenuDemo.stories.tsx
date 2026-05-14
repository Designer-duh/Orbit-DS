import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import NavigationMenuDemo from '../../examples/navigation-menu-demo'

const meta: Meta<typeof NavigationMenuDemo> = {
  title: 'Components/NavigationMenu',
  component: NavigationMenuDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof NavigationMenuDemo>

export const Default: Story = {}
