import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TypographyInlineCode from '../../examples/typography-inline-code'

const meta: Meta<typeof TypographyInlineCode> = {
  title: 'Components/Typography',
  component: TypographyInlineCode,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TypographyInlineCode>

export const InlineCode: Story = {}
