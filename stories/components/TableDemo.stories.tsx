import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import TableDemo from '../../examples/table-demo'

const meta: Meta<typeof TableDemo> = {
  title: 'Components/Table',
  component: TableDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof TableDemo>

export const Default: Story = {}
