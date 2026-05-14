import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputOtpPattern from '../../examples/input-otp-pattern'

const meta: Meta<typeof InputOtpPattern> = {
  title: 'Components/InputOTP',
  component: InputOtpPattern,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputOtpPattern>

export const Pattern: Story = {}
