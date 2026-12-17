"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    ComposedChart,
    Legend,
    Line,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import {
    MdBarChart,
    MdMultilineChart,
    MdShowChart,
} from "react-icons/md";
import { CategoryChartItem } from "@/app/lib/types/dashboard";

interface ChartProps {
    data: CategoryChartItem[];
}

type FilterType = "all" | "stock" | "products";
type ChartViewType = "composed" | "bar" | "area";

export default function Chart({ data }: ChartProps) {
    const [filter, setFilter] = useState<FilterType>("all");
    const [chartView, setChartView] = useState<ChartViewType>("composed");

    const filterTabs: { id: FilterType; label: string }[] = [
        { id: "all", label: "All" },
        { id: "stock", label: "Stock Units" },
        { id: "products", label: "Products" },
    ];

    const viewTabs: { id: ChartViewType; label: string; icon: React.ReactNode }[] = [
        { id: "composed", label: "Composed", icon: <MdMultilineChart className="text-sm" /> },
        { id: "bar", label: "Bar", icon: <MdBarChart className="text-sm" /> },
        { id: "area", label: "Area", icon: <MdShowChart className="text-sm" /> },
    ];

    const tooltipStyle = {
        backgroundColor: "var(--card)",
        borderColor: "var(--border)",
        borderRadius: "10px",
        color: "var(--foreground)",
        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.15)",
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-[460px] p-5 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors shadow-xs flex flex-col"
        >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                {/* Left Title*/}
                <div className="flex items-center gap-2.5">
                    <h2 className="text-lg font-semibold text-foreground">
                        Category Analytics
                    </h2>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        Live Inventory
                    </span>
                </div>

                {/* Right: chart type, metric filter */}
                <div className="flex flex-wrap items-center gap-2">
                    {/* chart type */}
                    <div className="flex items-center gap-1 p-1 rounded-lg bg-muted border border-border">
                        {viewTabs.map((view) => {
                            const isActive = chartView === view.id;
                            return (
                                <button
                                    key={view.id}
                                    type="button"
                                    onClick={() => setChartView(view.id)}
                                    title={`Switch to ${view.label} Chart`}
                                    className={`relative inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                                        isActive
                                            ? "text-foreground"
                                            : "text-muted-foreground hover:text-foreground"
                                    }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="chartViewTypePill"
                                            transition={{
                                                type: "spring",
                                                stiffness: 380,
                                                damping: 30,
                                            }}
                                            className="absolute inset-0 bg-card rounded-md shadow-xs border border-border/60"
                                        />
                                    )}
                                    <span className="relative z-10">{view.icon}</span>
                                    <span className="relative z-10 hidden sm:inline">
                                        {view.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* filter */}
                    <div className="flex items-center gap-1 p-1 rounded-lg bg-muted border border-border">
                        {filterTabs.map((tab) => {
                            const isActive = filter === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setFilter(tab.id)}
                                    className={`relative px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                                        isActive
                                            ? "text-foreground"
                                            : "text-muted-foreground hover:text-foreground"
                                    }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="chartFilterPill"
                                            transition={{
                                                type: "spring",
                                                stiffness: 380,
                                                damping: 30,
                                            }}
                                            className="absolute inset-0 bg-card rounded-md shadow-xs border border-border/60"
                                        />
                                    )}
                                    <span className="relative z-10">{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Chart Area */}
            <motion.div
                key={chartView}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="flex-1 w-full min-h-0"
            >
                <ResponsiveContainer width="100%" height="100%">
                    {chartView === "composed" ? (
                        <ComposedChart
                            data={data}
                            margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
                        >
                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="var(--border)"
                                vertical={false}
                                opacity={0.6}
                            />
                            <XAxis
                                dataKey="name"
                                stroke="var(--muted-foreground)"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                yAxisId="left"
                                allowDecimals={false}
                                stroke="var(--muted-foreground)"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                yAxisId="right"
                                orientation="right"
                                allowDecimals={false}
                                stroke="var(--muted-foreground)"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <Tooltip
                                cursor={{ fill: "var(--muted)", opacity: 0.35 }}
                                contentStyle={tooltipStyle}
                            />
                            <Legend wrapperStyle={{ paddingTop: "10px" }} />

                            {(filter === "all" || filter === "stock") && (
                                <Bar
                                    yAxisId="left"
                                    name="Total Stock Units"
                                    dataKey="stock"
                                    fill="var(--primary)"
                                    radius={[6, 6, 0, 0]}
                                    maxBarSize={44}
                                    animationDuration={750}
                                />
                            )}

                            {(filter === "all" || filter === "products") && (
                                <Line
                                    yAxisId="right"
                                    name="Listed Products"
                                    type="monotone"
                                    dataKey="products"
                                    stroke="var(--success)"
                                    strokeWidth={3}
                                    dot={{ r: 5, fill: "var(--success)", strokeWidth: 0 }}
                                    activeDot={{
                                        r: 7,
                                        fill: "var(--success)",
                                        stroke: "var(--card)",
                                        strokeWidth: 2,
                                    }}
                                    animationDuration={900}
                                />
                            )}
                        </ComposedChart>
                    ) : chartView === "bar" ? (
                        <BarChart
                            data={data}
                            margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
                            barGap={8}
                        >
                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="var(--border)"
                                vertical={false}
                                opacity={0.6}
                            />
                            <XAxis
                                dataKey="name"
                                stroke="var(--muted-foreground)"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                allowDecimals={false}
                                stroke="var(--muted-foreground)"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <Tooltip
                                cursor={{ fill: "var(--muted)", opacity: 0.35 }}
                                contentStyle={tooltipStyle}
                            />
                            <Legend wrapperStyle={{ paddingTop: "10px" }} />

                            {(filter === "all" || filter === "stock") && (
                                <Bar
                                    name="Total Stock Units"
                                    dataKey="stock"
                                    fill="var(--primary)"
                                    radius={[6, 6, 0, 0]}
                                    maxBarSize={42}
                                    animationDuration={750}
                                />
                            )}

                            {(filter === "all" || filter === "products") && (
                                <Bar
                                    name="Listed Products"
                                    dataKey="products"
                                    fill="var(--success)"
                                    radius={[6, 6, 0, 0]}
                                    maxBarSize={42}
                                    animationDuration={900}
                                />
                            )}
                        </BarChart>
                    ) : (
                        <AreaChart
                            data={data}
                            margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
                        >
                            <defs>
                                <linearGradient id="stockGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop
                                        offset="5%"
                                        stopColor="var(--primary)"
                                        stopOpacity={0.35}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="var(--primary)"
                                        stopOpacity={0.0}
                                    />
                                </linearGradient>
                                <linearGradient
                                    id="productsGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="var(--success)"
                                        stopOpacity={0.35}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="var(--success)"
                                        stopOpacity={0.0}
                                    />
                                </linearGradient>
                            </defs>

                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="var(--border)"
                                vertical={false}
                                opacity={0.6}
                            />
                            <XAxis
                                dataKey="name"
                                stroke="var(--muted-foreground)"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                allowDecimals={false}
                                stroke="var(--muted-foreground)"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <Tooltip
                                cursor={{
                                    stroke: "var(--muted-foreground)",
                                    strokeWidth: 1,
                                    strokeDasharray: "4 4",
                                }}
                                contentStyle={tooltipStyle}
                            />
                            <Legend wrapperStyle={{ paddingTop: "10px" }} />

                            {(filter === "all" || filter === "stock") && (
                                <Area
                                    name="Total Stock Units"
                                    type="monotone"
                                    dataKey="stock"
                                    stroke="var(--primary)"
                                    strokeWidth={2.5}
                                    fillOpacity={1}
                                    fill="url(#stockGradient)"
                                    animationDuration={750}
                                />
                            )}

                            {(filter === "all" || filter === "products") && (
                                <Area
                                    name="Listed Products"
                                    type="monotone"
                                    dataKey="products"
                                    stroke="var(--success)"
                                    strokeWidth={2.5}
                                    fillOpacity={1}
                                    fill="url(#productsGradient)"
                                    animationDuration={900}
                                />
                            )}
                        </AreaChart>
                    )}
                </ResponsiveContainer>
            </motion.div>
        </motion.div>
    );
}