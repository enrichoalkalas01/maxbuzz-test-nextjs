import { DataTable } from "@/components/generals/tables/components/data-table";

export default async function TaskPage({
    data = [],
    columns = null,
    tableToolbarSearchName = null,
}) {
    return (
        <>
            <div className="h-full flex-1 flex-col space-y-8 p-8 md:flex">
                <DataTable
                    data={data}
                    columns={columns}
                    tableToolbarSearchName={tableToolbarSearchName}
                />
            </div>
        </>
    );
}
