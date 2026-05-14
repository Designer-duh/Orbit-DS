import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TypographyH1 from '../../examples/typography-h1'

const meta: Meta<typeof TypographyH1> = {
  title: 'Components/Typography',
  component: TypographyH1,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TypographyH1>

export const H1: Story = {}
