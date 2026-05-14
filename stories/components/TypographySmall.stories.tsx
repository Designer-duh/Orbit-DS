import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TypographySmall from '../../examples/typography-small'

const meta: Meta<typeof TypographySmall> = {
  title: 'Components/Typography',
  component: TypographySmall,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TypographySmall>

export const Small: Story = {}
