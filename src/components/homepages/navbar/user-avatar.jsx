"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Badge } from "@/components/shadcn/ui/badge";

import { useUserStore } from "@/utils/stores/user";

const UserAvatar = () => {
    const { access_token } = useUserStore();
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return null;
    }

    return (
        <section className="w-10 h-10">
            {!access_token ? (
                <>
                    <div className="w-full h-full flex align-center">
                        <Link href="/login" className="h-full">
                            <Badge
                                variant={"outline"}
                                className="cursor-pointer h-full"
                            >
                                <span>Login</span>
                            </Badge>
                        </Link>
                    </div>
                </>
            ) : (
                <div className="w-10 h-10 rounded-full bg-gray-200 cursor-pointer">
                    <Link href={"/dashboard"}>
                        <div className="w-10 h-10 rounded-full bg-gray-200 cursor-pointer" />
                    </Link>
                </div>
            )}
        </section>
    );
};

export default UserAvatar;
