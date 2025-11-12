import React from "react"
import Logo from "../assets/Logo.png"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

function Header() {
  return (
    <>
      <header className="bg-transparent dark:bg-transparent w-[90%] sm:w-[85%] lg:w-[75%] border border-gray-500 dark:border-gray-700 rounded-full mt-3 px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 hover:border-blue-500 hover:shadow-lg transition-all duration-300">
        
        {/* Left: Logo */}
        <div className="logo flex items-center gap-2 cursor-pointer">
          <img
            src={Logo}
            alt="FastChat Logo"
            className="w-10 h-10 sm:w-10 sm:h-10 object-contain"
          />
          
        </div>

        {/* Right: Breadcrumb */}
        <div className="component w-full sm:w-auto overflow-x-auto">
          <Breadcrumb>
            <BreadcrumbList className="flex flex-nowrap justify-center sm:justify-end gap-1 sm:gap-2">
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="/"
                  className="text-sm sm:text-base font-bold font-mono text-white whitespace-nowrap"
                >
                  HOME
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="/product"
                  className="text-sm sm:text-base font-bold font-mono text-white whitespace-nowrap"
                >
                  PRODUCT
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="/gallery"
                  className="text-sm sm:text-base font-bold font-mono text-white whitespace-nowrap"
                >
                  GALLERY
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="/experts"
                  className="text-sm sm:text-base font-bold font-mono text-white whitespace-nowrap"
                >
                  TEAM
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="/contact"
                  className="text-sm sm:text-base font-bold font-mono text-white whitespace-nowrap"
                >
                  CONTACT US.
                </BreadcrumbLink>
              </BreadcrumbItem>
             
            </BreadcrumbList>
          </Breadcrumb>
           
           

        </div>
      </header>
    </>
  )
}

export default Header
