import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TypographyTable from '../../examples/typography-table'

const meta: Meta<typeof TypographyTable> = {
  title: 'Components/Typography',
  component: TypographyTable,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TypographyTable>

export const Table: Story = {}
