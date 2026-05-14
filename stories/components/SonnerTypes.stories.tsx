import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SonnerTypes from '../../examples/sonner-types'

const meta: Meta<typeof SonnerTypes> = {
  title: 'Components/Sonner',
  component: SonnerTypes,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SonnerTypes>

export const Types: Story = {}
