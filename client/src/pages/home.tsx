import { Calculator, Shield, BarChart3, ArrowRightLeft, Image, DollarSign, Receipt, Crop, Maximize, Minimize2, Smartphone } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

const calculatorTools = [
  {
    title: "EMI Calculator",
    description: "Calculate Equated Monthly Installments for home, car, and personal loans with detailed amortization schedules.",
    icon: DollarSign,
    href: "/emi-calculator",
    color: "from-blue-500 to-blue-600",
    testId: "card-emi-calculator"
  },
  {
    title: "GST Calculator", 
    description: "Add or remove GST from any amount with accurate tax breakdowns and multiple rate options.",
    icon: Receipt,
    href: "/gst-calculator",
    color: "from-green-500 to-green-600",
    testId: "card-gst-calculator"
  },
  {
    title: "Loan Calculator",
    description: "Calculate loan payments, total interest, and create detailed amortization schedules.",
    icon: Calculator,
    href: "/loan-calculator",
    color: "from-purple-500 to-purple-600",
    testId: "card-loan-calculator"
  },
];

const converterTools = [
  {
    title: "Unit Converter",
    description: "Convert between different units of measurement including length, weight, and currency.",
    icon: ArrowRightLeft,
    href: "/converters",
    color: "from-orange-500 to-orange-600",
    testId: "card-unit-converter"
  },
  {
    title: "File Converter", 
    description: "Convert PDF to Word documents and transform images between different formats.",
    icon: ArrowRightLeft,
    href: "/converters",
    color: "from-teal-500 to-teal-600",
    testId: "card-file-converter"
  },
];

const imageTools = [
  {
    title: "Image Cropper",
    description: "Remove unwanted areas and focus on specific parts of your images with precise cropping tools.",
    icon: Crop,
    href: "/image-cropper",
    color: "from-pink-500 to-pink-600", 
    testId: "card-image-cropper"
  },
  {
    title: "Image Resizer",
    description: "Change image dimensions for web, print, or social media with preset sizes and aspect ratio control.",
    icon: Maximize,
    href: "/image-resizer",
    color: "from-indigo-500 to-indigo-600",
    testId: "card-image-resizer"
  },
  {
    title: "Image Compressor",
    description: "Reduce file sizes while maintaining quality with advanced compression settings and format options.",
    icon: Minimize2,
    href: "/image-compressor", 
    color: "from-rose-500 to-rose-600",
    testId: "card-image-compressor"
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Complete Digital Toolkit
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
            Professional financial calculators, powerful unit converters, file conversion tools, and advanced image editing capabilities. Everything you need in one place.
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/emi-calculator">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700" data-testid="cta-get-started">
                Get Started
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="outline" size="lg" data-testid="cta-learn-more">
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        {/* Financial Calculators */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Financial Calculators</h2>
            <p className="text-lg text-gray-600">
              Professional-grade calculators for loans, taxes, and financial planning.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {calculatorTools.map((tool) => (
              <Link key={tool.href} href={tool.href}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer" data-testid={tool.testId}>
                  <CardHeader className={`bg-gradient-to-r ${tool.color} text-white`}>
                    <div className="flex items-center space-x-2">
                      <tool.icon className="h-6 w-6" />
                      <h3 className="text-xl font-semibold">{tool.title}</h3>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <p className="text-gray-600">{tool.description}</p>
                    <Button variant="outline" className="w-full mt-4">
                      Open Calculator
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Converters */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Converters</h2>
            <p className="text-lg text-gray-600">
              Powerful conversion tools for units, currencies, and file formats.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {converterTools.map((tool) => (
              <Link key={tool.href} href={tool.href}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer" data-testid={tool.testId}>
                  <CardHeader className={`bg-gradient-to-r ${tool.color} text-white`}>
                    <div className="flex items-center space-x-2">
                      <tool.icon className="h-6 w-6" />
                      <h3 className="text-xl font-semibold">{tool.title}</h3>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <p className="text-gray-600">{tool.description}</p>
                    <Button variant="outline" className="w-full mt-4">
                      Open Converter
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Image Editor */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Image Editor</h2>
            <p className="text-lg text-gray-600">
              Professional image editing tools for cropping, resizing, and compression.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {imageTools.map((tool) => (
              <Link key={tool.href} href={tool.href}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer" data-testid={tool.testId}>
                  <CardHeader className={`bg-gradient-to-r ${tool.color} text-white`}>
                    <div className="flex items-center space-x-2">
                      <tool.icon className="h-6 w-6" />
                      <h3 className="text-xl font-semibold">{tool.title}</h3>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <p className="text-gray-600">{tool.description}</p>
                    <Button variant="outline" className="w-full mt-4">
                      Open Editor
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Feature Section */}
        <section id="features" className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Toolkit?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-2xl text-primary-blue" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Secure & Private</h4>
              <p className="text-gray-600 text-sm">All calculations and processing happen in your browser. Your data never leaves your device, ensuring complete privacy and security.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="text-2xl text-primary-green" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Mobile Friendly</h4>
              <p className="text-gray-600 text-sm">Responsive design that works perfectly on all devices. Access your tools anywhere, anytime, on desktop, tablet, or mobile.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="text-2xl text-primary-purple" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Comprehensive Toolkit</h4>
              <p className="text-gray-600 text-sm">Financial calculators, unit converters, file conversion, and image editing tools all in one place.</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Choose from our comprehensive collection of professional tools and start working more efficiently today.
          </p>
          <div className="flex justify-center space-x-4 flex-wrap gap-4">
            <Link href="/emi-calculator">
              <Button size="lg" variant="secondary" data-testid="cta-calculators">
                Try Calculators
              </Button>
            </Link>
            <Link href="/converters">
              <Button size="lg" variant="secondary" data-testid="cta-converters">
                Use Converters
              </Button>
            </Link>
            <Link href="/image-cropper">
              <Button size="lg" variant="secondary" data-testid="cta-image-editor">
                Edit Images
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}