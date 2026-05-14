import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputWithButton from '../../examples/input-with-button'

const meta: Meta<typeof InputWithButton> = {
  title: 'Components/Input',
  component: InputWithButton,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputWithButton>

export const WithButton: Story = {}
