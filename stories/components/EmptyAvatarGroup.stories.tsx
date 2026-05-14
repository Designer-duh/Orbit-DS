import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import EmptyAvatarGroup from '../../examples/empty-avatar-group'

const meta: Meta<typeof EmptyAvatarGroup> = {
  title: 'Components/Empty',
  component: EmptyAvatarGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof EmptyAvatarGroup>

export const AvatarGroup: Story = {}
