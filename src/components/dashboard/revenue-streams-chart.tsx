"use client"

import * as React from "react"
import { Pie, PieChart } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartConfig } from "@/components/ui/chart"

const chartData = [
  { stream: "تبلیغات گوگل", revenue: 275, fill: "var(--color-google)" },
  { stream: "شبکه‌های اجتماعی", revenue: 200, fill: "var(--color-social)" },
  { stream: "SEO", revenue: 187, fill: "var(--color-seo)" },
  { stream: "بازاریابی محتوا", revenue: 173, fill: "var(--color-content)" },
  { stream: "ایمیل مارکتینگ", revenue: 90, fill: "var(--color-email)" },
]

const chartConfig = {
  revenue: {
    label: "درآمد",
  },
  google: {
    label: "تبلیغات گوگل",
    color: "hsl(var(--chart-1))",
  },
  social: {
    label: "شبکه‌های اجتماعی",
    color: "hsl(var(--chart-2))",
  },
  seo: {
    label: "SEO",
    color: "hsl(var(--chart-3))",
  },
  content: {
    label: "بازاریابی محتوا",
    color: "hsl(var(--chart-4))",
  },
  email: {
    label: "ایمیل مارکتینگ",
    color: "hsl(var(--chart-5))",
  },
} satisfies ChartConfig

export function RevenueStreamsChart() {
  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square max-h-[300px]"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="revenue"
          nameKey="stream"
          innerRadius={60}
          strokeWidth={5}
          labelLine={false}
          label={({ percent }) => `${Math.round(percent * 100)}%`}
          className="stroke-background"
        />
        <ChartLegend
          content={<ChartLegendContent nameKey="stream" />}
          className="flex-wrap gap-2 [&>*]:basis-1/3 [&>*]:justify-center"
        />
      </PieChart>
    </ChartContainer>
  )
}
