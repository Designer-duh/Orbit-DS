import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SpinnerSize from '../../examples/spinner-size'

const meta: Meta<typeof SpinnerSize> = {
  title: 'Components/Spinner',
  component: SpinnerSize,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SpinnerSize>

export const Size: Story = {}
