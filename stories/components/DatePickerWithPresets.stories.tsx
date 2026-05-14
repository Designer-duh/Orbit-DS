import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import DatePickerWithPresets from '../../examples/date-picker-with-presets'

const meta: Meta<typeof DatePickerWithPresets> = {
  title: 'Components/DatePicker',
  component: DatePickerWithPresets,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof DatePickerWithPresets>

export const WithPresets: Story = {}
