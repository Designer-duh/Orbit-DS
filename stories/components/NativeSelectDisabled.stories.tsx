import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import NativeSelectDisabled from '../../examples/native-select-disabled'

const meta: Meta<typeof NativeSelectDisabled> = {
  title: 'Components/NativeSelect',
  component: NativeSelectDisabled,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof NativeSelectDisabled>

export const Disabled: Story = {}
