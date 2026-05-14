import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TypographyH2 from '../../examples/typography-h2'

const meta: Meta<typeof TypographyH2> = {
  title: 'Components/Typography',
  component: TypographyH2,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TypographyH2>

export const H2: Story = {}
