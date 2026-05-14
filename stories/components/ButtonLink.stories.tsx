import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonLink from '../../examples/button-link'

const meta: Meta<typeof ButtonLink> = {
  title: 'Components/Button',
  component: ButtonLink,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonLink>

export const Link: Story = {}
