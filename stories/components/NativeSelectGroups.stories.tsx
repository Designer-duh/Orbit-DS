import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import NativeSelectGroups from '../../examples/native-select-groups'

const meta: Meta<typeof NativeSelectGroups> = {
  title: 'Components/NativeSelect',
  component: NativeSelectGroups,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof NativeSelectGroups>

export const Groups: Story = {}
