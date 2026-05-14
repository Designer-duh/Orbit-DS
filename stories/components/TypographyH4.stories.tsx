import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TypographyH4 from '../../examples/typography-h4'

const meta: Meta<typeof TypographyH4> = {
  title: 'Components/Typography',
  component: TypographyH4,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TypographyH4>

export const H4: Story = {}
