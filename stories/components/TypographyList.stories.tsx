import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TypographyList from '../../examples/typography-list'

const meta: Meta<typeof TypographyList> = {
  title: 'Components/Typography',
  component: TypographyList,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TypographyList>

export const List: Story = {}
