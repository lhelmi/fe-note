"use client"

import { useState } from "react";
import React from "react"
import Image from "next/image";
import { RiSearchLine } from "react-icons/ri";
import { Button } from "antd";
import { AuthModal } from "@/components/modal/AuthModal";

const Navbar = () => {
    const [showModalAuth, setModalAuth] = useState(false);
    return (
        <header className="bg-white">
            <div className="mx-auto flex h-17 items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
                <a className="flex items-center gap-3" href="#" >
                    <Image src="/assets/logo.png" alt="logo" width={40} height={40} />
                    <h2>Note</h2>
                </a>

                <div className="relative">
                    <div className="flex items-center justify-center gap-2 border border-neutral-300 pr-2 py-2 rounded-md w-95">
                        <div className="border-r border-neutral-300 px-2">
                            <RiSearchLine size={18}/>
                        </div>
                       <input type="text" className="outline-0" placeholder="Cari..." />
                    </div>

                </div>

                <div className="flex items-center justify-end">
                    <div className="flex items-center gap-4">
                        <div className="sm:flex sm:gap-4">
                            <Button
                                className="block rounded-md bg-white border border-neutral-600 px-5 py-2.5 text-sm
                                font-medium text-neutral transition hover:bg-(--secondary-color) hover:text-white"
                                onClick={() => setModalAuth(true)}
                            >
                                Login
                            </Button>

                            <Button
                                className="hidden rounded-md px-5 py-2.5 text-sm font-medium text-white
                                bg-(--secondary-color) transition hover:bg-(--secondary-dark-color) sm:block"
                                onClick={() => setModalAuth(true)}
                            >
                                Register
                            </Button>
                            </div>

                            <button className="block rounded-sm bg-gray-100 p-2.5 text-gray-600 transition hover:text-gray-600/75 md:hidden">
                            <span className="sr-only">Toggle menu</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" data-darkreader-inline-stroke="" style={{ '--darkreader-inline-stroke': 'currentColor' }}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            <AuthModal open={showModalAuth} onClose={() => setModalAuth(false)}/>
        </header>
    );
}

export default Navbar;