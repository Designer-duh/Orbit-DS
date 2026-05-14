import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TypographyDemo from '../../examples/typography-demo'

const meta: Meta<typeof TypographyDemo> = {
  title: 'Components/Typography',
  component: TypographyDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TypographyDemo>

export const Default: Story = {}
