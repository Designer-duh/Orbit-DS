import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import * as Phosphor from '@phosphor-icons/react'
import * as React from 'react'

type IconWeight = 'thin' | 'light' | 'regular' | 'bold' | 'fill' | 'duotone'
const WEIGHTS: IconWeight[] = ['thin', 'light', 'regular', 'bold', 'fill', 'duotone']

// Filter to only React icon components, dedupe the *Icon aliases Phosphor exports
const iconEntries = Object.entries(Phosphor)
  .filter(([name, value]) => {
    if (typeof value !== 'object' && typeof value !== 'function') return false
    if (!/^[A-Z]/.test(name)) return false
    if (name === 'IconContext' || name === 'IconBase' || name === 'SSR') return false
    // Phosphor v2 ships every icon under both `Foo` and `FooIcon`. Keep just `Foo`.
    if (name.endsWith('Icon') && name.length > 4 && (Phosphor as Record<string, unknown>)[name.slice(0, -4)]) {
      return false
    }
    return true
  })
  .sort(([a], [b]) => a.localeCompare(b))

const meta: Meta = {
  title: 'Icons/Phosphor',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'The full Phosphor icon set (1500+ icons), shown in the four outlined weights — thin, light, regular, and bold.',
      },
    },
  },
  argTypes: {
    weight: { control: 'select', options: WEIGHTS },
    size: { control: { type: 'range', min: 12, max: 64, step: 2 } },
    search: { control: 'text' },
  },
  args: { weight: 'regular' as IconWeight, size: 24, search: '' },
}
export default meta
type Story = StoryObj

const IconGrid: React.FC<{ weight: IconWeight; size: number; search: string }> = ({ weight, size, search }) => {
  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase()
    return q
      ? iconEntries.filter(([n]) => n.toLowerCase().includes(q))
      : iconEntries
  }, [search])

  return (
    <div className="p-6">
      <div className="mb-4 text-sm text-muted-foreground">
        Showing <span className="text-foreground font-medium">{filtered.length}</span> of {iconEntries.length} icons · weight <code>{weight}</code>
      </div>
      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))' }}
      >
        {filtered.map(([name, Icon]) => {
          const Cmp = Icon as React.ComponentType<{ weight?: IconWeight; size?: number }>
          return (
            <div
              key={name}
              className="group flex flex-col items-center gap-1 rounded-md border bg-card p-3 transition hover:bg-accent"
              title={name}
            >
              <Cmp weight={weight} size={size} />
              <span className="truncate w-full text-center text-[10px] text-muted-foreground">
                {name}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export const All: Story = {
  name: 'All Icons',
  render: (args: { weight: IconWeight; size: number; search: string }) => <IconGrid {...args} />,
}

export const Thin: Story = {
  name: 'Weight · Thin',
  args: { weight: 'thin' },
  render: (args: { weight: IconWeight; size: number; search: string }) => <IconGrid {...args} />,
}
export const Light: Story = {
  name: 'Weight · Light',
  args: { weight: 'light' },
  render: (args: { weight: IconWeight; size: number; search: string }) => <IconGrid {...args} />,
}
export const Regular: Story = {
  name: 'Weight · Regular',
  args: { weight: 'regular' },
  render: (args: { weight: IconWeight; size: number; search: string }) => <IconGrid {...args} />,
}
export const Bold: Story = {
  name: 'Weight · Bold',
  args: { weight: 'bold' },
  render: (args: { weight: IconWeight; size: number; search: string }) => <IconGrid {...args} />,
}
export const Fill: Story = {
  name: 'Weight · Fill',
  args: { weight: 'fill' },
  render: (args: { weight: IconWeight; size: number; search: string }) => <IconGrid {...args} />,
}
export const Duotone: Story = {
  name: 'Weight · Duotone',
  args: { weight: 'duotone' },
  render: (args: { weight: IconWeight; size: number; search: string }) => <IconGrid {...args} />,
}

export const WeightComparison: Story = {
  name: 'Weight Comparison',
  parameters: { layout: 'centered' },
  render: () => {
    const sample = ['House', 'Heart', 'Star', 'MagnifyingGlass', 'Gear', 'User', 'Bell', 'Cloud', 'Calendar', 'Camera']
    return (
      <div className="p-8">
        <table className="text-sm">
          <thead>
            <tr className="text-muted-foreground">
              <th className="p-2 text-left">Icon</th>
              {WEIGHTS.map((w) => (
                <th key={w} className="p-2 capitalize">
                  {w}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sample.map((name) => {
              const Icon = (Phosphor as Record<string, unknown>)[name] as React.ComponentType<{ weight: IconWeight; size: number }> | undefined
              if (!Icon) return null
              return (
                <tr key={name} className="border-t">
                  <td className="p-2 font-mono text-xs">{name}</td>
                  {WEIGHTS.map((w) => (
                    <td key={w} className="p-2">
                      <Icon weight={w} size={28} />
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    )
  },
}
