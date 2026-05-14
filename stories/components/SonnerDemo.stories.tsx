import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SonnerDemo from '../../examples/sonner-demo'

const meta: Meta<typeof SonnerDemo> = {
  title: 'Components/Sonner',
  component: SonnerDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SonnerDemo>

export const Default: Story = {}
