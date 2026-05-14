import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TypographyH3 from '../../examples/typography-h3'

const meta: Meta<typeof TypographyH3> = {
  title: 'Components/Typography',
  component: TypographyH3,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TypographyH3>

export const H3: Story = {}
