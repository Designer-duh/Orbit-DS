import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import AvatarDemo from '../../examples/avatar-demo'

const meta: Meta<typeof AvatarDemo> = {
  title: 'Components/Avatar',
  component: AvatarDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof AvatarDemo>

export const Default: Story = {}
