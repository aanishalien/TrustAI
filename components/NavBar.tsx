"use client";
import Link from "next/link";
import { Button } from "./ui/button";



export default function NavBar(){
    return (
        <nav className="block w-full max-w-screen px-4 py-4 mx-auto bg-white bg-opacity-90 sticky top-0 shadow lg:px-8 backdrop-blur-lg z-[9999]">
            <div className="container flex flex-wrap items-center justify-between mx-auto text-slate-800">
                <Link href="/" className="mr-4 block cursor-pointer py-1.5 text-blue-600 font-bold text-2xl">
                    TrustAI
                </Link>
                <div className="hidden lg:block">
                    <ul className="hidden md:flex gap-x-6 text-black-">
                        
                        <Link href="/login" className="bg-black-600 hover:bg-black-500 text-black px-8 py-2 rounded-md">
                            Sign In
                        </Link>
                         <div className="flex min-h-svh flex-col items-center justify-center">
            <Button>Click me</Button>
            </div>
                    </ul>
                </div>
                
            </div>
        </nav>
    )
}