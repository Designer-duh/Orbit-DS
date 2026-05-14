import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CheckboxWithText from '../../examples/checkbox-with-text'

const meta: Meta<typeof CheckboxWithText> = {
  title: 'Components/Checkbox',
  component: CheckboxWithText,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CheckboxWithText>

export const WithText: Story = {}
