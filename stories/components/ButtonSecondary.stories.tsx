import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonSecondary from '../../examples/button-secondary'

const meta: Meta<typeof ButtonSecondary> = {
  title: 'Components/Button',
  component: ButtonSecondary,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonSecondary>

export const Secondary: Story = {}
