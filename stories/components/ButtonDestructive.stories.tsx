import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonDestructive from '../../examples/button-destructive'

const meta: Meta<typeof ButtonDestructive> = {
  title: 'Components/Button',
  component: ButtonDestructive,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonDestructive>

export const Destructive: Story = {}
