import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TabsDemo from '../../examples/tabs-demo'

const meta: Meta<typeof TabsDemo> = {
  title: 'Components/Tabs',
  component: TabsDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TabsDemo>

export const Default: Story = {}
