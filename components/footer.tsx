import Image from "next/image"
import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 sm:gap-8">
          <div className="space-y-4 sm:col-span-2 lg:col-span-1 xl:col-span-2">
            <div className="flex items-center space-x-2">
              <Image
                src="/images/udaan-logo-full.png"
                alt="Udaan Nepal Logo"
                width={120}
                height={40}
                className="h-8 w-auto sm:h-10"
              />
            </div>
            <p className="text-background/80 leading-relaxed text-sm sm:text-base">
              The leading recruitment platform helping companies hire better, faster, and more efficiently across the
              globe.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              <Link
                href="#"
                className="text-background/80 hover:text-secondary transition-colors p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <Facebook size={18} className="sm:w-5 sm:h-5" />
              </Link>
              <Link
                href="#"
                className="text-background/80 hover:text-secondary transition-colors p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <Twitter size={18} className="sm:w-5 sm:h-5" />
              </Link>
              <Link
                href="#"
                className="text-background/80 hover:text-secondary transition-colors p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <Instagram size={18} className="sm:w-5 sm:h-5" />
              </Link>
              <Link
                href="#"
                className="text-background/80 hover:text-secondary transition-colors p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <Linkedin size={18} className="sm:w-5 sm:h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="sm:col-span-2 lg:col-span-1 xl:col-span-1">
            <h3 className="font-semibold text-lg mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/features" className="text-background/80 hover:text-secondary transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-background/80 hover:text-secondary transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/integrations" className="text-background/80 hover:text-secondary transition-colors">
                  Integrations
                </Link>
              </li>
              <li>
                <Link href="/api" className="text-background/80 hover:text-secondary transition-colors">
                  API
                </Link>
              </li>
              <li>
                <Link href="/security" className="text-background/80 hover:text-secondary transition-colors">
                  Security
                </Link>
              </li>
            </ul>
          </div>

          {/* Job Categories */}
          <div className="lg:col-span-1 xl:col-span-1">
            <h3 className="font-semibold text-lg mb-4">Popular Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/jobs/healthcare" className="text-background/80 hover:text-secondary transition-colors">
                  Healthcare
                </Link>
              </li>
              <li>
                <Link href="/jobs/construction" className="text-background/80 hover:text-secondary transition-colors">
                  Construction
                </Link>
              </li>
              <li>
                <Link href="/jobs/hospitality" className="text-background/80 hover:text-secondary transition-colors">
                  Hospitality
                </Link>
              </li>
              <li>
                <Link href="/jobs/it" className="text-background/80 hover:text-secondary transition-colors">
                  Information Technology
                </Link>
              </li>
              <li>
                <Link href="/jobs/skilled-trades" className="text-background/80 hover:text-secondary transition-colors">
                  Skilled Trades
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-1 xl:col-span-1">
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/blog" className="text-background/80 hover:text-secondary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="text-background/80 hover:text-secondary transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/help-center" className="text-background/80 hover:text-secondary transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/webinars" className="text-background/80 hover:text-secondary transition-colors">
                  Webinars
                </Link>
              </li>
              <li>
                <Link href="/templates" className="text-background/80 hover:text-secondary transition-colors">
                  Templates
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-1 xl:col-span-1">
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-secondary mt-1 flex-shrink-0" />
                <div className="text-background/80">
                  <p>Putalisadak, Kathmandu</p>
                  <p>Nepal - 44600</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-secondary flex-shrink-0" />
                <span className="text-background/80">+977-1-4123456</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-secondary flex-shrink-0" />
                <span className="text-background/80">info@udaannepal.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-background/80 text-xs sm:text-sm text-center sm:text-left">
              © 2024 Udaan Nepal. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center sm:justify-end space-x-4 sm:space-x-6">
              <Link
                href="/privacy"
                className="text-background/80 hover:text-secondary text-xs sm:text-sm transition-colors min-h-[44px] flex items-center"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-background/80 hover:text-secondary text-xs sm:text-sm transition-colors min-h-[44px] flex items-center"
              >
                Terms of Service
              </Link>
              <Link
                href="/cookies"
                className="text-background/80 hover:text-secondary text-xs sm:text-sm transition-colors min-h-[44px] flex items-center"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
