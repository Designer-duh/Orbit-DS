import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import KbdButton from '../../examples/kbd-button'

const meta: Meta<typeof KbdButton> = {
  title: 'Components/Kbd',
  component: KbdButton,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof KbdButton>

export const Button: Story = {}
