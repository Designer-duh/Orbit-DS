import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import DatePickerWithRange from '../../examples/date-picker-with-range'

const meta: Meta<typeof DatePickerWithRange> = {
  title: 'Components/DatePicker',
  component: DatePickerWithRange,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof DatePickerWithRange>

export const WithRange: Story = {}
