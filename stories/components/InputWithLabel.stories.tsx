import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputWithLabel from '../../examples/input-with-label'

const meta: Meta<typeof InputWithLabel> = {
  title: 'Components/Input',
  component: InputWithLabel,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputWithLabel>

export const WithLabel: Story = {}
