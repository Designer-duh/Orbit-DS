import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TypographyBlockquote from '../../examples/typography-blockquote'

const meta: Meta<typeof TypographyBlockquote> = {
  title: 'Components/Typography',
  component: TypographyBlockquote,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TypographyBlockquote>

export const Blockquote: Story = {}
