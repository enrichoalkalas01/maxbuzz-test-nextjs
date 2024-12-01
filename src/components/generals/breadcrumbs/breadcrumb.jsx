"use client";

import React from "react";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/shadcn/ui/breadcrumb";
import { Button } from "@/components/shadcn/ui/button";

export const BreadcrumbWrapper = ({ LinkURL = [] }) => {
    const pathname = usePathname();
    const [items, setItems] = useState(LinkURL || []);

    useEffect(() => {
        if (!pathname) return;

        const segments = pathname.split("/").filter(Boolean);
        const accumulatedPaths = [];
        const breadcrumbItems = segments.map((segment, index) => {
            const accumulatedPath =
                "/" + segments.slice(0, index + 1).join("/");
            accumulatedPaths.push(accumulatedPath);
            const name = segment.charAt(0).toUpperCase() + segment.slice(1);

            return {
                name: name,
                path: accumulatedPath,
            };
        });

        // breadcrumbItems.unshift({
        //     name: "Home",
        //     path: "/",
        // });

        setItems(breadcrumbItems);
    }, [pathname]);

    return (
        <>
            <Breadcrumb>
                <BreadcrumbList>
                    {items?.map((e, i) => {
                        if (
                            i === items.length - 1 ||
                            e.name === "Show" ||
                            e.name === "Edit"
                        ) {
                            return (
                                <React.Fragment key={i}>
                                    {i !== items.length - 1 && (
                                        <React.Fragment>
                                            <BreadcrumbItem>
                                                <BreadcrumbPage>
                                                    <span className="text-gray-500">
                                                        {e.name}
                                                    </span>
                                                </BreadcrumbPage>
                                            </BreadcrumbItem>
                                            <BreadcrumbSeparator />
                                        </React.Fragment>
                                    )}

                                    {i === items.length - 1 && (
                                        <React.Fragment>
                                            <BreadcrumbItem>
                                                <BreadcrumbPage>
                                                    <span>{e.name}</span>
                                                </BreadcrumbPage>
                                            </BreadcrumbItem>
                                        </React.Fragment>
                                    )}
                                </React.Fragment>
                            );
                        } else {
                            return (
                                <React.Fragment key={i}>
                                    <BreadcrumbItem>
                                        <BreadcrumbLink asChild>
                                            <Link href={e.path}>
                                                <span>{e.name}</span>
                                            </Link>
                                        </BreadcrumbLink>
                                    </BreadcrumbItem>
                                    <BreadcrumbSeparator />
                                </React.Fragment>
                            );
                        }
                    })}
                </BreadcrumbList>
            </Breadcrumb>
        </>
    );
};
