import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputWithText from '../../examples/input-with-text'

const meta: Meta<typeof InputWithText> = {
  title: 'Components/Input',
  component: InputWithText,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputWithText>

export const WithText: Story = {}
