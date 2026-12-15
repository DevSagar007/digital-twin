"use client"

import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

import { StatusBadge } from "@/components/shared/status-badge"
import { formatClock } from "@/lib/format"
import type { Reading } from "@/lib/types"
import { cn } from "@/lib/utils"

/**
 * One metric per chart, because the units differ and a shared axis would mislead.
 * Old data loses its colour, gets a dashed line and says "last known", so it
 * cannot be mistaken for a live value even in a screenshot.
 */
export function ReadingChart({ reading, isLive }: { reading: Reading; isLive: boolean }) {
  const { label, unit, value, limit, history } = reading
  const values = history.map((point) => point.value)
  const low = Math.min(...values)
  const high = Math.max(...values)
  // The limit is always in view, also when every reading is above it.
  const bottom = Math.min(low, limit)
  const top = Math.max(high, limit)
  const padding = Math.max((top - bottom) * 0.12, 0.2)
  const isAboveLimit = value > limit

  return (
    <figure className="flex min-w-0 flex-col gap-3">
      <figcaption className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{isLive ? label : `${label}, last known`}</p>
          <p className={cn("text-2xl font-semibold tracking-tight tabular-nums", !isLive && "text-muted-foreground italic")}>
            {value.toFixed(1)} <span className="text-base font-normal">{unit}</span>
          </p>
        </div>
        {isAboveLimit && <StatusBadge tone={isLive ? "critical" : "neutral"} label={isLive ? "Above limit" : "Was above limit"} />}
      </figcaption>

      <div className="h-40" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 320, height: 160 }}>
          <LineChart data={history} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="at"
              type="number"
              domain={["dataMin", "dataMax"]}
              tickCount={3}
              tickFormatter={(at: number) => formatClock(at).slice(0, 5)}
              tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
              tickLine={false}
              axisLine={false}
              minTickGap={32}
            />
            <YAxis
              domain={[bottom - padding, top + padding]}
              tickCount={4}
              tickFormatter={(tick: number) => tick.toFixed(top - bottom < 10 ? 1 : 0)}
              tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
              tickLine={false}
              axisLine={false}
              width={40}
            />
            <Tooltip
              formatter={(point) => [`${Number(point).toFixed(1)} ${unit}`, label]}
              labelFormatter={(at) => formatClock(Number(at))}
              contentStyle={{ borderRadius: 6, borderColor: "var(--border)", boxShadow: "var(--card-shadow)", fontSize: 13 }}
              itemStyle={{ color: "var(--foreground)" }}
            />
            <ReferenceLine
              y={limit}
              stroke="var(--chart-limit)"
              strokeWidth={1.5}
              label={{ value: `Limit ${limit}`, position: "insideBottomRight", fontSize: 12, fontWeight: 500, fill: "var(--chart-limit)" }}
            />
            <Line
              dataKey="value"
              type="linear"
              stroke={isLive ? "var(--chart-line)" : "var(--chart-stale)"}
              strokeWidth={2}
              strokeDasharray={isLive ? undefined : "5 4"}
              dot={false}
              activeDot={{ r: 4 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="text-sm text-muted-foreground">
        Over 5 minutes: low {low.toFixed(1)}, high {high.toFixed(1)}. Limit (red line): {limit} {unit}.
      </p>
    </figure>
  )
}
