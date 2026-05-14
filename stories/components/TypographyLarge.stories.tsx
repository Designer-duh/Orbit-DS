import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TypographyLarge from '../../examples/typography-large'

const meta: Meta<typeof TypographyLarge> = {
  title: 'Components/Typography',
  component: TypographyLarge,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TypographyLarge>

export const Large: Story = {}
