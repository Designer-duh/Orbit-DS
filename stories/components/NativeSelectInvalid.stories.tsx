import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import NativeSelectInvalid from '../../examples/native-select-invalid'

const meta: Meta<typeof NativeSelectInvalid> = {
  title: 'Components/NativeSelect',
  component: NativeSelectInvalid,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof NativeSelectInvalid>

export const Invalid: Story = {}
