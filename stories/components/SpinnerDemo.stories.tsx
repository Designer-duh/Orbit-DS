import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SpinnerDemo from '../../examples/spinner-demo'

const meta: Meta<typeof SpinnerDemo> = {
  title: 'Components/Spinner',
  component: SpinnerDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SpinnerDemo>

export const Default: Story = {}
