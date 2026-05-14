import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import DataTableDemo from '../../examples/data-table-demo'

const meta: Meta<typeof DataTableDemo> = {
  title: 'Components/DataTable',
  component: DataTableDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof DataTableDemo>

export const Default: Story = {}
