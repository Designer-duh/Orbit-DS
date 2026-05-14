import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonSize from '../../examples/button-size'

const meta: Meta<typeof ButtonSize> = {
  title: 'Components/Button',
  component: ButtonSize,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonSize>

export const Size: Story = {}
