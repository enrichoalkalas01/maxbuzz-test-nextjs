"use client";

import React from "react";
import SearchBar from "./search-bar";
import LanguageDropdown from "./language-dropdown";
import ActionIcons from "./action-icons";
import UserAvatar from "./user-avatar";

const Header = () => {
    return (
        <section className="border-b w-full">
            <header className="w-full md:w-5/6 mx-auto flex justify-center items-center justify-between p-4 gap-4">
                <div className="w-auto px-8">
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                        <span className="text-lg font-bold">Numisroad</span>
                    </div>
                </div>

                <div className="w-full">
                    <SearchBar />
                </div>

                <div className="w-auto px-4">
                    <div className="w-full flex items-center gap-8">
                        <ActionIcons />
                        <UserAvatar />
                    </div>
                </div>
            </header>
        </section>
    );
};

export default Header;
