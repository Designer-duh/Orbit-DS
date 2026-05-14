import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CardDemo from '../../examples/card-demo'

const meta: Meta<typeof CardDemo> = {
  title: 'Components/Card',
  component: CardDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CardDemo>

export const Default: Story = {}
