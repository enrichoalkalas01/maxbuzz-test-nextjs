"use client";

import React from "react";

const LanguageDropdown = () => {
    return (
        <select className="bg-transparent border-none text-gray-700 focus:outline-none">
            <option value="en">EN</option>
            <option value="id">ID</option>
        </select>
    );
};

export default LanguageDropdown;
