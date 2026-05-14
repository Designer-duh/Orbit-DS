import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonAsChild from '../../examples/button-as-child'

const meta: Meta<typeof ButtonAsChild> = {
  title: 'Components/Button',
  component: ButtonAsChild,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonAsChild>

export const AsChild: Story = {}
