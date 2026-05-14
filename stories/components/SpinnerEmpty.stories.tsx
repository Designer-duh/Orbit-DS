import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SpinnerEmpty from '../../examples/spinner-empty'

const meta: Meta<typeof SpinnerEmpty> = {
  title: 'Components/Spinner',
  component: SpinnerEmpty,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SpinnerEmpty>

export const Empty: Story = {}
