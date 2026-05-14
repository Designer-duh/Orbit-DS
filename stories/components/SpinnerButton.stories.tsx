import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SpinnerButton from '../../examples/spinner-button'

const meta: Meta<typeof SpinnerButton> = {
  title: 'Components/Spinner',
  component: SpinnerButton,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SpinnerButton>

export const Button: Story = {}
