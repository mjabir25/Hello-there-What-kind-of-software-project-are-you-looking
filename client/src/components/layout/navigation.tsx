import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  Calculator, 
  ArrowRightLeft, 
  Image, 
  Menu, 
  X,
  ChevronDown,
  DollarSign,
  Receipt,
  Home,
  Crop,
  Maximize,
  Minimize2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location === path;

  const calculatorItems = [
    { href: "/emi-calculator", label: "EMI Calculator", icon: DollarSign },
    { href: "/gst-calculator", label: "GST Calculator", icon: Receipt },
    { href: "/loan-calculator", label: "Loan Calculator", icon: Calculator },
  ];

  const imageEditorItems = [
    { href: "/image-cropper", label: "Image Cropper", icon: Crop },
    { href: "/image-resizer", label: "Image Resizer", icon: Maximize },
    { href: "/image-compressor", label: "Image Compressor", icon: Minimize2 },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2 text-gray-900 hover:text-blue-600 transition-colors">
              <Calculator className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold">Complete Digital Toolkit</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {/* Home */}
            <Link href="/">
              <Button
                variant={isActive("/") ? "default" : "ghost"}
                className="flex items-center space-x-1"
                data-testid="nav-home"
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </Button>
            </Link>

            {/* Calculators Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant={calculatorItems.some(item => isActive(item.href)) ? "default" : "ghost"}
                  className="flex items-center space-x-1"
                  data-testid="nav-calculators"
                >
                  <Calculator className="h-4 w-4" />
                  <span>Calculators</span>
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                {calculatorItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href} className="flex items-center space-x-2 w-full">
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Converters */}
            <Link href="/converters">
              <Button
                variant={isActive("/converters") ? "default" : "ghost"}
                className="flex items-center space-x-1"
                data-testid="nav-converters"
              >
                <ArrowRightLeft className="h-4 w-4" />
                <span>Converters</span>
              </Button>
            </Link>

            {/* Image Editor Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant={imageEditorItems.some(item => isActive(item.href)) ? "default" : "ghost"}
                  className="flex items-center space-x-1"
                  data-testid="nav-image-editor"
                >
                  <Image className="h-4 w-4" />
                  <span>Image Editor</span>
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                {imageEditorItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href} className="flex items-center space-x-2 w-full">
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-2">
            <div className="space-y-1">
              {/* Home */}
              <Link href="/">
                <Button
                  variant={isActive("/") ? "default" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid="mobile-nav-home"
                >
                  <Home className="mr-2 h-4 w-4" />
                  Home
                </Button>
              </Link>

              {/* Calculator Section */}
              <div className="px-3 py-2">
                <div className="text-sm font-medium text-gray-500 mb-1">Calculators</div>
                <div className="space-y-1 ml-4">
                  {calculatorItems.map((item) => (
                    <Link key={item.href} href={item.href}>
                      <Button
                        variant={isActive(item.href) ? "default" : "ghost"}
                        className="w-full justify-start text-sm"
                        onClick={() => setMobileMenuOpen(false)}
                        data-testid={`mobile-nav-${item.href.slice(1)}`}
                      >
                        <item.icon className="mr-2 h-4 w-4" />
                        {item.label}
                      </Button>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Converters */}
              <Link href="/converters">
                <Button
                  variant={isActive("/converters") ? "default" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid="mobile-nav-converters"
                >
                  <ArrowRightLeft className="mr-2 h-4 w-4" />
                  Converters
                </Button>
              </Link>

              {/* Image Editor Section */}
              <div className="px-3 py-2">
                <div className="text-sm font-medium text-gray-500 mb-1">Image Editor</div>
                <div className="space-y-1 ml-4">
                  {imageEditorItems.map((item) => (
                    <Link key={item.href} href={item.href}>
                      <Button
                        variant={isActive(item.href) ? "default" : "ghost"}
                        className="w-full justify-start text-sm"
                        onClick={() => setMobileMenuOpen(false)}
                        data-testid={`mobile-nav-${item.href.slice(1)}`}
                      >
                        <item.icon className="mr-2 h-4 w-4" />
                        {item.label}
                      </Button>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}