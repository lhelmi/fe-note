"use client"

import React from "react";
import Image from "next/image";
import { RiEarthLine, RiFolderOpenLine, RiUserHeartLine, RiUserLine } from "react-icons/ri";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar = () => {
    const path = usePathname();

    const navItems = [
        {
            label : "Explore",
            href : "/",
            icon : <RiEarthLine size={20}/>,
        },
        {
            label : "My Note",
            href : "/my-note",
            icon : <RiFolderOpenLine size={20}/>,
        },
        {
            label : "My Favorite",
            href : "/favorite",
            icon : <RiUserHeartLine size={20}/>,
        },
        {
            label : "Profile",
            href : "/profile",
            icon : <RiUserLine size={20}/>,
        },

    ];

    const isActive = (href) => (href === "/" ? path === href : path.startsWith(href));

    return (
        <aside
            className="block fixed top-24 left-5 h-[calc(100vh-7.5rem)] bg-white p-4
            shadow-lg border border-neutral-200 rounded-2xl z-40 w-64">
            <div className="flex flex-col items-center">
                <div className="flex items-center gap-4">
                    <Image
                        src="/assets/profile.png"
                        alt="profile"
                        className="rounded-full"
                        width={55} height={55}
                    />
                    <div className="flex flex-col">
                        <h2 className="font-bold text-xl">Name Name </h2>
                        <span className="wrap-break-words">email@email.com</span>
                    </div>
                </div>
            </div>
            <hr className="border border-neutral-300 my-3"/>
            <nav className="space-y-2">
                {navItems.map(item => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`flex flex-row gap-2 items-center px-3 py-4 rounded-xl transition font-medium
                            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--secondary-color)
                            ${isActive(item.href) ? "bg-(--secondary-light-color) text-(--secondary-color)" : 
                            "hover:bg-neutral-100 text-neutral-600"}  duration-200 `}
                    >
                        {item.icon}
                        {item.label}
                    </Link>
                ))}

                <button
                    type="button"
                    // onClick=""
                    className="inline-flex items-center justify-center h-12 w-full rounded-full bg-(--secondary-color) text-white
                    font-medium transition py-4 hover:bg-(--secondary-dark-color) duration-200 cursor-pointer"
                >
                    Upload Note
                </button>
                
            </nav>
        </aside>
    );
}

export default Sidebar;