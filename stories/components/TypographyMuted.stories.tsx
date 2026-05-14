import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TypographyMuted from '../../examples/typography-muted'

const meta: Meta<typeof TypographyMuted> = {
  title: 'Components/Typography',
  component: TypographyMuted,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TypographyMuted>

export const Muted: Story = {}
