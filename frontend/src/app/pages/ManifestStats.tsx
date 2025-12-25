import { StatCard } from "@/components/stat-card"
import { Table } from "@/components/table"

export default function ManifestStats() {
    return (
        <div className="container mx-auto py-8 space-y-8">

            <section>
                <h1 className="text-3xl font-bold mb-6">Manifest Statistics</h1>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <StatCard label="Total Revenue" value="$45,231.89" change={20.1} changeLabel="from last month" trend="up" />
                    <StatCard label="Subscriptions" value="+2350" change={180.1} changeLabel="from last month" trend="up" />
                    <StatCard label="Sales" value="+12,234" change={19} changeLabel="from last month" trend="up" />
                    <StatCard label="Active Now" value="+573" change={201} changeLabel="since last hour" trend="up" />
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-bold mb-4">Data Table</h2>
                <div className="border rounded-md">
                    {/* Assuming Table is a basic component, usually Shadcn tables are composite. 
                Using a placeholder or looking for a 'Table' export if it exists. 
                Based on installation output: src/components/table.tsx was created.
            */}
                    <Table />
                </div>
            </section>

        </div>
    )
}
