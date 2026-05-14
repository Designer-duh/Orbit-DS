import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SpinnerItem from '../../examples/spinner-item'

const meta: Meta<typeof SpinnerItem> = {
  title: 'Components/Spinner',
  component: SpinnerItem,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SpinnerItem>

export const Item: Story = {}
