import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonWithIcon from '../../examples/button-with-icon'

const meta: Meta<typeof ButtonWithIcon> = {
  title: 'Components/Button',
  component: ButtonWithIcon,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonWithIcon>

export const WithIcon: Story = {}
