
import { MdAttachMoney, MdInventory2, MdSupervisedUserCircle } from "react-icons/md";
import Card from "../components/dashboard/Card/Card";
import Chart from "../components/dashboard/Chart/Chart";
import Rightbar from "../components/dashboard/Rightbar/Rightbar";
import Transactions from "../components/dashboard/Transactions/Transactions";
import { FadeIn, StaggerContainer, StaggerItem } from "../components/MotionPrimitives";
import { fetchCategoryChartData, fetchDashboardCardsStats } from "../lib/data";
import { Suspense } from "react";

async function DashboardCardsSection() {
    const stats = await fetchDashboardCardsStats();

    const formattedUsers = new Intl.NumberFormat("en-US").format(stats.totalUsers);
    const formattedStock = new Intl.NumberFormat("en-US").format(stats.totalStock);
    const formattedInventoryValue = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(stats.inventoryValue);

    return (
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <StaggerItem>
                <Card
                    title="Total Users"
                    number={formattedUsers}
                    highlightText={`${stats.activeUsers} active`}
                    subtitle="accounts in system"
                    isPositive={stats.activeUsers > 0}
                    icon={<MdSupervisedUserCircle />}
                />
            </StaggerItem>
            <StaggerItem>
                <Card
                    title="Total Stock"
                    number={formattedStock}
                    highlightText={`${stats.lowStockCount} low/out`}
                    subtitle="items need restock"
                    isPositive={stats.lowStockCount === 0}
                    icon={<MdInventory2 />}
                />
            </StaggerItem>
            <StaggerItem>
                <Card
                    title="Inventory Value"
                    number={formattedInventoryValue}
                    highlightText={`${stats.totalProducts} products`}
                    subtitle="listed in catalog"
                    isPositive={stats.totalProducts > 0}
                    icon={<MdAttachMoney />}
                />
            </StaggerItem>
        </StaggerContainer>
    )

}

async function DashboardChartSection() {
    const chartData = await fetchCategoryChartData();
    return (
        <FadeIn delay={0.3}>
            <Chart data={chartData} />
        </FadeIn>
    )
}

export default function DashboardPage() {

    return (
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">
            {/*  */}
            <div className="xl:col-span-3 flex flex-col gap-5 min-w-0">
                <Suspense
                    fallback={
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className="h-32 rounded-xl bg-card border border-border animate-pulse"
                                />
                            ))}
                        </div>
                    }
                >
                    <DashboardCardsSection />
                </Suspense>

                <Suspense
                    fallback={
                        <div className="h-80 w-full rounded-xl bg-card border border-border animate-pulse" />
                    }
                >
                    <FadeIn delay={0.2}>
                        <Transactions />
                    </FadeIn>
                </Suspense>

                <Suspense
                    fallback={
                        <div className="h-[440px] w-full rounded-xl bg-card border border-border animate-pulse" />
                    }
                >
                    <DashboardChartSection />
                </Suspense>

            </div>

            <div className="xl:col-span-1">
                <FadeIn delay={0.25}>
                    <Rightbar />
                </FadeIn>
            </div>
        </div>
    )
}

