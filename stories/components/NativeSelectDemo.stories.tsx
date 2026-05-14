import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import NativeSelectDemo from '../../examples/native-select-demo'

const meta: Meta<typeof NativeSelectDemo> = {
  title: 'Components/NativeSelect',
  component: NativeSelectDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof NativeSelectDemo>

export const Default: Story = {}
