import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CollapsibleDemo from '../../examples/collapsible-demo'

const meta: Meta<typeof CollapsibleDemo> = {
  title: 'Components/Collapsible',
  component: CollapsibleDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CollapsibleDemo>

export const Default: Story = {}
