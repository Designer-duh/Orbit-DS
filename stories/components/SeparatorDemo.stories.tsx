import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SeparatorDemo from '../../examples/separator-demo'

const meta: Meta<typeof SeparatorDemo> = {
  title: 'Components/Separator',
  component: SeparatorDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SeparatorDemo>

export const Default: Story = {}
