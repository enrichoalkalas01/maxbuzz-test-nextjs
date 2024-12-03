"use client";

import { MoreHorizontal, Eye, PencilLine } from "lucide-react";

import { Button } from "@/components/shadcn/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
    DropdownMenuShortcut,
} from "@/components/shadcn/ui/dropdown-menu";
import Link from "next/link";

export function TableRowActions({ table }) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
                >
                    <MoreHorizontal />
                    <span className="sr-only">Open menu</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[160px]">
                <Link href={`/admin/products/${table.row.original.id}`}>
                    <DropdownMenuItem className="cursor-pointer">
                        <Eye />
                        <span>Read</span>
                    </DropdownMenuItem>
                </Link>
                <Link href={`/admin/products/${table.row.original.id}/update`}>
                    <DropdownMenuItem className="cursor-pointer">
                        <PencilLine />
                        <span>Edit</span>
                    </DropdownMenuItem>
                </Link>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
