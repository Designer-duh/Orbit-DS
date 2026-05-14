import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ToggleWithText from '../../examples/toggle-with-text'

const meta: Meta<typeof ToggleWithText> = {
  title: 'Components/Toggle',
  component: ToggleWithText,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ToggleWithText>

export const WithText: Story = {}
