"use client";

import React from "react";
import { ShoppingCart, Bell, Mail } from "lucide-react";

const ActionIcons = () => {
    return (
        <section className="w-full">
            <div className="w-full flex items-center text-gray-700 gap-4">
                <ShoppingCart className="w-5 h-5 cursor-pointer" />
                <Bell className="w-5 h-5 cursor-pointer" />
            </div>
        </section>
    );
};

export default ActionIcons;
