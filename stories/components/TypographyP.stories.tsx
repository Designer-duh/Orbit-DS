import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TypographyP from '../../examples/typography-p'

const meta: Meta<typeof TypographyP> = {
  title: 'Components/Typography',
  component: TypographyP,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TypographyP>

export const P: Story = {}
