"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 lg:h-18">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Image
                src="/images/udaan-icon.png"
                alt="Udaan Nepal Logo"
                width={32}
                height={32}
                className="h-8 w-8 sm:h-10 sm:w-10"
              />
              <span className="font-serif font-bold text-lg sm:text-xl">UDAAN NEPAL</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <div className="flex items-center space-x-6 lg:space-x-8">
              <Link href="/features" className="hover:text-secondary transition-colors text-sm lg:text-base">
                Features
              </Link>
              <Link href="/about" className="hover:text-secondary transition-colors text-sm lg:text-base">
                About
              </Link>
              <Link href="/blog" className="hover:text-secondary transition-colors text-sm lg:text-base">
                Blog
              </Link>
              <Link href="/contact" className="hover:text-secondary transition-colors text-sm lg:text-base">
                Contact
              </Link>
            </div>
            <div className="flex items-center space-x-3 lg:space-x-4">
              <ThemeToggle />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="secondary" className="mr-2 text-sm lg:text-base px-3 lg:px-4">
                    Sign In
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem>
                    <Link href="#" className="w-full">
                      Login as Applicant
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="#" className="w-full">
                      Login as Agency
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="#" className="w-full">
                      Login as Agent
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent text-sm lg:text-base px-3 lg:px-4"
                  >
                    Get Started Free
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem>
                    <Link href="#" className="w-full">
                      Register as Applicant
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="#" className="w-full">
                      Register as Agency
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="#" className="w-full">
                      Register as Agent
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="md:hidden">
            <div className="flex items-center space-x-2">
              <ThemeToggle />
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-primary-foreground hover:text-secondary p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 border-t border-secondary/20">
              <Link
                href="/features"
                className="block px-3 py-3 hover:text-secondary transition-colors text-base min-h-[44px] flex items-center"
              >
                Features
              </Link>
              <Link
                href="/about"
                className="block px-3 py-3 hover:text-secondary transition-colors text-base min-h-[44px] flex items-center"
              >
                About
              </Link>
              <Link
                href="/blog"
                className="block px-3 py-3 hover:text-secondary transition-colors text-base min-h-[44px] flex items-center"
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className="block px-3 py-3 hover:text-secondary transition-colors text-base min-h-[44px] flex items-center"
              >
                Contact
              </Link>
              <div className="flex flex-col space-y-2 px-3 py-3">
                <div className="space-y-2">
                  <div className="text-sm font-medium text-primary-foreground/80 px-2">Sign In</div>
                  <Link href="#" className="block">
                    <Button variant="secondary" size="sm" className="w-full min-h-[44px] justify-start">
                      Login as Applicant
                    </Button>
                  </Link>
                  <Link href="#" className="block">
                    <Button variant="secondary" size="sm" className="w-full min-h-[44px] justify-start">
                      Login as Agency
                    </Button>
                  </Link>
                  <Link href="#" className="block">
                    <Button variant="secondary" size="sm" className="w-full min-h-[44px] justify-start">
                      Login as Agent
                    </Button>
                  </Link>
                </div>
                <div className="space-y-2 pt-2">
                  <div className="text-sm font-medium text-primary-foreground/80 px-2">Get Started</div>
                  <Link href="#" className="block">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-secondary text-secondary bg-transparent w-full min-h-[44px] justify-start"
                    >
                      Register as Applicant
                    </Button>
                  </Link>
                  <Link href="#" className="block">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-secondary text-secondary bg-transparent w-full min-h-[44px] justify-start"
                    >
                      Register as Agency
                    </Button>
                  </Link>
                  <Link href="#" className="block">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-secondary text-secondary bg-transparent w-full min-h-[44px] justify-start"
                    >
                      Register as Agent
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
