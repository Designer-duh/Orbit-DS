import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import DatePickerDemo from '../../examples/date-picker-demo'

const meta: Meta<typeof DatePickerDemo> = {
  title: 'Components/DatePicker',
  component: DatePickerDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof DatePickerDemo>

export const Default: Story = {}
