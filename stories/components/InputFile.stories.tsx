import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputFile from '../../examples/input-file'

const meta: Meta<typeof InputFile> = {
  title: 'Components/Input',
  component: InputFile,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputFile>

export const File: Story = {}
