"use client";

// import { columns } from "./components/columns";
// import { DataTable } from "./components/data-table";
// import { DataTableColumnHeader } from "./components/data-table-column-header";
// import { DataTableRowActions } from "./components/data-table-row-actions";
import { Checkbox } from "@/components/shadcn/ui/checkbox";
import TableData from "./components/table-data";

// New Features
// import { createColumnHelper, flexRender } from "@tanstack/react-table";

// import { useTable } from "@refinedev/core";
import { useState } from "react";

export default function TableStatic({ tableData = [] }) {
    const [columnTable, setColumnTable] = useState([
        {
            accessor: "id",
            header: (e) => {
                return (
                    <Checkbox
                        checked={e.table.getIsAllPageRowsSelected()}
                        onCheckedChange={(value) =>
                            e.table.toggleAllPageRowsSelected(value)
                        }
                        aria-label="Select all"
                        className="translate-y-[2px]"
                    />
                );
            },
            // cell: (e) => {
            //     return (
            //         <Checkbox
            //             checked={e.row.getIsSelected()}
            //             onCheckedChange={(value) => e.row.toggleSelected(value)}
            //             aria-label="Select row"
            //             className="translate-y-[2px]"
            //         />
            //     );
            // },
            enableSorting: false,
            enableHiding: false,
        },
        {
            accessor: "Test",
            header: (e) => {
                return (
                    <>
                        {/* <DataTableColumnHeader
                            column={e.column}
                            title={`${i.replaceAll("_", " ")}`}
                        /> */}
                    </>
                );
            },
            // cell: (info) => <div className="px-4">{info.getValue()}</div>,
            enableSorting: true,
            enableHiding: false,
        },
        {
            accessor: "actions",
            header: () => {
                return <></>;
            },
            // cell: (row) => {
            //     return (
            //         <div className="px-4">
            //             {/* <DataTableRowActions row={row.row} /> */}
            //         </div>
            //     );
            // },
            enableSorting: true,
            enableHiding: false,
        },
    ]);

    return (
        <>
            <span>asd Table</span>
            <TableData data={tableData || []} columns={columnTable} />
        </>
    );
}
