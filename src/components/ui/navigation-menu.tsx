"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  NavigationMenu as NavigationMenuPrimitive,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle
} from "@radix-ui/react-navigation-menu"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const NavigationMenu = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive
    ref={ref}
    className={cn("relative z-10 flex items-center", className)}
    {...props}
  >
    {children}
  </NavigationMenuPrimitive>
))
NavigationMenu.displayName = NavigationMenuPrimitive.displayName

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
}
