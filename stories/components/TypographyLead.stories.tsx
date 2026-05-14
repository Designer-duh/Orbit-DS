import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TypographyLead from '../../examples/typography-lead'

const meta: Meta<typeof TypographyLead> = {
  title: 'Components/Typography',
  component: TypographyLead,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TypographyLead>

export const Lead: Story = {}
