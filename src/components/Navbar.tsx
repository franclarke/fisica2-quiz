"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Atom, BookOpen, BrainCircuit, MessageSquare } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
    { name: "Inicio", href: "/", icon: Atom },
    { name: "Teoría", href: "/teoria", icon: BookOpen },
    { name: "Quiz", href: "/quiz", icon: BrainCircuit },
    { name: "Tutor IA", href: "/tutor", icon: MessageSquare },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link href="/" className="flex items-center space-x-2 group">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
                                <Atom className="text-primary-foreground w-5 h-5" />
                            </div>
                            <span className="text-lg font-bold text-foreground tracking-tight">
                                Física<span className="text-muted-foreground">II</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-1">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Button
                                        key={item.name}
                                        asChild
                                        variant={isActive ? "secondary" : "ghost"}
                                        size="sm"
                                        className={cn(
                                            "justify-start",
                                            isActive && "bg-secondary text-secondary-foreground"
                                        )}
                                    >
                                        <Link href={item.href}>
                                            <item.icon className="w-4 h-4 mr-2" />
                                            {item.name}
                                        </Link>
                                    </Button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden border-t border-border bg-background">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Button
                                    key={item.name}
                                    asChild
                                    variant={isActive ? "secondary" : "ghost"}
                                    className="w-full justify-start"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <Link href={item.href}>
                                        <item.icon className="w-4 h-4 mr-2" />
                                        {item.name}
                                    </Link>
                                </Button>
                            );
                        })}
                    </div>
                </div>
            )}
        </nav>
    );
}
