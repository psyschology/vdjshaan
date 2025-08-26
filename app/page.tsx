"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Play,
  Download,
  Star,
  Award,
  Users,
  Music,
  Video,
  ShoppingCart,
  X,
  Zap,
  Flame,
  TrendingUp,
  Crown,
  Shield,
  Sparkles,
  Menu,
  CreditCard,
  Lock,
  CheckCircle,
} from "lucide-react"
import Image from "next/image"

const featuredContent = [
  {
    id: 1,
    title: "MIRAGE 4 - BOLLY FUSION & AFRO HOUSE",
    type: "video",
    price: 1299,
    originalPrice: 1599,
    duration: "52:30",
    description: "A symphony of Bollywood fusion and Afro house beats with stunning 4K visuals",
    image: "/images/mirage-4-cover.png",
    featured: true,
    downloads: 4850,
    trending: true,
    energy: "EXTREME",
  },
  {
    id: 2,
    title: "BOLLYWOOD FIRE MASHUP 2024",
    type: "video",
    price: 899,
    originalPrice: 1199,
    duration: "45:30",
    description: "Explosive Bollywood hits with mind-blowing visuals that will set your event on fire",
    image: "/images/vdj-shaan-performing.png",
    featured: true,
    downloads: 2850,
    trending: true,
    energy: "HIGH",
  },
  {
    id: 3,
    title: "CLUB BANGERS VOL. 3 - ULTIMATE",
    type: "audio",
    price: 699,
    originalPrice: 899,
    duration: "32:15",
    description: "High-voltage club tracks that will make your crowd go absolutely wild",
    image: "/images/vdj-shaan-stylish.png",
    featured: true,
    downloads: 1890,
    trending: true,
    energy: "EXTREME",
  },
  {
    id: 4,
    title: "WEDDING SPECIAL DELUXE MIX",
    type: "video",
    price: 1099,
    originalPrice: 1399,
    duration: "60:00",
    description: "Premium wedding celebration mix with stunning visual effects that create magical moments",
    image: "/images/vdj-shaan-award.png",
    featured: false,
    downloads: 1267,
    trending: false,
    energy: "PREMIUM",
  },
]

export default function HomePage() {
  const [purchasedItems, setPurchasedItems] = useState<number[]>([])
  const [downloadedItems, setDownloadedItems] = useState<number[]>([])
  const [isProcessingPayment, setIsProcessingPayment] = useState<number | null>(null)
  const [showSuccess, setShowSuccess] = useState(false)
  const [selectedItem, setSelectedItem] = useState<(typeof featuredContent)[0] | null>(null)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [paymentForm, setPaymentForm] = useState({
    email: "",
    phone: "",
    name: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  })

  const handlePurchase = (item: (typeof featuredContent)[0]) => {
    setSelectedItem(item)
    setIsCheckoutOpen(true)
  }

  const processPayment = async () => {
    if (!selectedItem) return

    setIsProcessingPayment(selectedItem.id)

    // Simulate Cashfree payment processing
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Mock successful payment
    setPurchasedItems((prev) => [...prev, selectedItem.id])
    setIsProcessingPayment(null)
    setIsCheckoutOpen(false)
    setSelectedItem(null)

    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 4000)
  }

  // Handle one-time download
  const handleDownload = (itemId: number) => {
    if (downloadedItems.includes(itemId)) {
      alert("This content has already been downloaded. Each purchase allows only ONE download for security.")
      return
    }

    setDownloadedItems((prev) => [...prev, itemId])

    // Simulate download
    const item = featuredContent.find((c) => c.id === itemId)
    alert(`DOWNLOADING "${item?.title}"... Your exclusive content will start shortly.`)
  }

  const EnergyBadge = ({ level }: { level: string }) => {
    const colors = {
      HIGH: "bg-gradient-to-r from-orange-500 to-red-500 text-white",
      EXTREME: "bg-gradient-to-r from-red-500 to-pink-600 text-white",
      PREMIUM: "bg-gradient-to-r from-purple-600 to-indigo-600 text-white",
    }

    return (
      <Badge className={`${colors[level as keyof typeof colors]} font-bold text-xs shadow-lg`}>
        <Zap className="w-3 h-3 mr-1" />
        {level}
      </Badge>
    )
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 opacity-95"></div>
        <Image
          src="/images/vdj-shaan-performing.png"
          alt="VDJ Shaan Background"
          fill
          className="object-cover opacity-10"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-60"></div>
      </div>

      <header className="border-b bg-black/90 backdrop-blur-xl sticky top-0 z-50 shadow-2xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Image
                  src="/images/vdj-shaan-logo.png"
                  alt="VDJ Shaan Logo"
                  width={120}
                  height={40}
                  className="h-8 md:h-10 w-auto brightness-0 invert"
                />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm text-gray-300 font-medium">India's No 1 VDJ</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <a
                href="#music"
                className="text-white hover:text-purple-400 transition-colors font-medium hover:scale-105 transform"
              >
                MUSIC
              </a>
              <a
                href="#videos"
                className="text-white hover:text-purple-400 transition-colors font-medium hover:scale-105 transform"
              >
                VIDEOS
              </a>
              <a
                href="#about"
                className="text-white hover:text-purple-400 transition-colors font-medium hover:scale-105 transform"
              >
                ABOUT
              </a>
              <a
                href="#contact"
                className="text-white hover:text-purple-400 transition-colors font-medium hover:scale-105 transform"
              >
                CONTACT
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <nav className="lg:hidden mt-4 pb-4 border-t border-gray-700 pt-4">
              <div className="flex flex-col space-y-4">
                <a href="#music" className="text-white hover:text-purple-400 transition-colors font-medium">
                  MUSIC
                </a>
                <a href="#videos" className="text-white hover:text-purple-400 transition-colors font-medium">
                  VIDEOS
                </a>
                <a href="#about" className="text-white hover:text-purple-400 transition-colors font-medium">
                  ABOUT
                </a>
                <a href="#contact" className="text-white hover:text-purple-400 transition-colors font-medium">
                  CONTACT
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>

      <section className="py-16 md:py-24 relative z-10">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="text-center lg:text-left">
              <Badge className="mb-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xl px-4 py-2 mx-auto lg:mx-0 inline-flex">
                <Crown className="w-4 h-4 mr-2" />
                AWARD WINNING VDJ
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-serif font-black text-white mb-6 lg:mb-8 leading-tight">
                INDIA'S{" "}
                <span className="text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text">
                  ULTIMATE
                </span>{" "}
                VDJ EXPERIENCE
              </h1>
              <p className="text-lg md:text-xl text-gray-300 mb-8 lg:mb-10 leading-relaxed font-medium max-w-2xl mx-auto lg:mx-0">
                Elevate your events with breathtaking visuals and electrifying music mixes. Purchase exclusive content
                from India's most celebrated VDJ.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center lg:justify-start">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 px-6 lg:px-8 py-3 lg:py-4 text-base lg:text-lg"
                  onClick={() => document.getElementById("music")?.scrollIntoView({ behavior: "smooth" })}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  BROWSE COLLECTION
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-purple-400 text-purple-400 hover:bg-purple-600 hover:text-white bg-transparent shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 px-6 lg:px-8 py-3 lg:py-4 text-base lg:text-lg"
                >
                  <Play className="w-5 h-5 mr-2" />
                  WATCH PREVIEW
                </Button>
              </div>
            </div>
            <div className="relative mt-8 lg:mt-0">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-700">
                <Image
                  src="/images/vdj-shaan-stylish.png"
                  alt="VDJ Shaan performing"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20" />
                <div className="absolute bottom-4 lg:bottom-8 left-4 lg:left-8 text-white">
                  <p className="text-xs lg:text-sm opacity-90 font-medium">LIVE PERFORMANCE</p>
                  <p className="text-lg lg:text-2xl font-bold">MUMBAI CONCERT 2024</p>
                </div>
                <div className="absolute top-4 lg:top-8 right-4 lg:right-8">
                  <Badge className="bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg text-xs">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    TRENDING
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gradient-to-r from-purple-900/30 to-pink-900/30 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="text-center transform hover:scale-110 transition-all duration-300">
              <div className="text-3xl lg:text-5xl font-serif font-black text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text mb-2">
                500+
              </div>
              <p className="text-gray-300 font-bold text-sm lg:text-base">EVENTS PERFORMED</p>
            </div>
            <div className="text-center transform hover:scale-110 transition-all duration-300">
              <div className="text-3xl lg:text-5xl font-serif font-black text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text mb-2">
                233K+
              </div>
              <p className="text-gray-300 font-bold text-sm lg:text-base">SOCIAL FOLLOWERS</p>
            </div>
            <div className="text-center transform hover:scale-110 transition-all duration-300">
              <div className="text-3xl lg:text-5xl font-serif font-black text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text mb-2">
                15+
              </div>
              <p className="text-gray-300 font-bold text-sm lg:text-base">AWARDS WON</p>
            </div>
            <div className="text-center transform hover:scale-110 transition-all duration-300">
              <div className="text-3xl lg:text-5xl font-serif font-black text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text mb-2">
                100+
              </div>
              <p className="text-gray-300 font-bold text-sm lg:text-base">EXCLUSIVE TRACKS</p>
            </div>
          </div>
        </div>
      </section>

      <section id="music" className="py-16 lg:py-24 relative z-10">
        {showSuccess && (
          <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
            <div className="bg-green-500 text-white px-8 py-4 rounded-lg shadow-2xl animate-bounce">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6" />
                <span className="font-bold text-lg">PAYMENT SUCCESSFUL!</span>
              </div>
            </div>
          </div>
        )}

        <div className="container mx-auto px-4">
          <div className="text-center mb-16 lg:mb-20">
            <h2 className="text-4xl lg:text-6xl font-serif font-black text-white mb-6">
              EXCLUSIVE{" "}
              <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">
                CONTENT
              </span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto font-medium leading-relaxed">
              Purchase and download premium music and video content. Each purchase includes one secure download for
              maximum exclusivity.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-10">
            {featuredContent.map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden hover:shadow-2xl transition-all duration-700 transform hover:scale-105 border-2 hover:border-purple-400 bg-gradient-to-br from-gray-900/90 to-purple-900/30 backdrop-blur-sm"
              >
                <div className="relative">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    width={400}
                    height={250}
                    className="w-full h-48 lg:h-56 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <Badge
                      variant={item.type === "video" ? "default" : "secondary"}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg px-2 py-1 text-xs"
                    >
                      {item.type === "video" ? <Video className="w-3 h-3 mr-1" /> : <Music className="w-3 h-3 mr-1" />}
                      {item.type.toUpperCase()}
                    </Badge>
                    <EnergyBadge level={item.energy} />
                  </div>

                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    {item.featured && (
                      <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg px-2 py-1 text-xs">
                        <Star className="w-3 h-3 mr-1" />
                        FEATURED
                      </Badge>
                    )}
                    {item.trending && (
                      <Badge className="bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg px-2 py-1 text-xs">
                        <Flame className="w-3 h-3 mr-1" />
                        HOT
                      </Badge>
                    )}
                  </div>

                  <div className="absolute bottom-4 right-4 bg-black/80 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                    {item.duration}
                  </div>
                </div>

                <CardHeader className="pb-4">
                  <CardTitle className="font-serif font-black text-lg lg:text-xl leading-tight text-white">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="font-medium text-sm lg:text-base text-gray-300">
                    {item.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex flex-col">
                      <div className="text-3xl lg:text-4xl font-serif font-black text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">
                        ₹{item.price}
                      </div>
                      {item.originalPrice && (
                        <div className="text-sm text-gray-400 line-through">₹{item.originalPrice}</div>
                      )}
                    </div>
                    <div className="flex items-center text-sm text-gray-400 font-bold">
                      <Users className="w-4 h-4 mr-1" />
                      {item.downloads.toLocaleString()}
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="flex gap-3 pt-0">
                  {!purchasedItems.includes(item.id) ? (
                    <Button
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 font-bold py-3"
                      onClick={() => handlePurchase(item)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      BUY NOW
                    </Button>
                  ) : (
                    <Button
                      className="flex-1 font-bold py-3"
                      variant={downloadedItems.includes(item.id) ? "secondary" : "default"}
                      onClick={() => handleDownload(item.id)}
                      disabled={downloadedItems.includes(item.id)}
                    >
                      {downloadedItems.includes(item.id) ? (
                        <>
                          <X className="w-4 h-4 mr-2" />
                          DOWNLOADED
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4 mr-2" />
                          DOWNLOAD NOW
                        </>
                      )}
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="sm:max-w-md bg-gradient-to-br from-gray-900 to-purple-900 border-purple-500 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center">Complete Your Purchase</DialogTitle>
            <DialogDescription className="text-gray-300 text-center">
              Secure checkout powered by Cashfree Payments
            </DialogDescription>
          </DialogHeader>

          {selectedItem && (
            <div className="space-y-6">
              <div className="bg-black/30 p-4 rounded-lg">
                <div className="flex items-center space-x-4">
                  <Image
                    src={selectedItem.image || "/placeholder.svg"}
                    alt={selectedItem.title}
                    width={80}
                    height={80}
                    className="rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{selectedItem.title}</h3>
                    <p className="text-gray-300 text-sm">
                      {selectedItem.type.toUpperCase()} • {selectedItem.duration}
                    </p>
                    <div className="flex items-center space-x-2 mt-2">
                      <span className="text-2xl font-bold text-purple-400">₹{selectedItem.price}</span>
                      {selectedItem.originalPrice && (
                        <span className="text-gray-400 line-through">₹{selectedItem.originalPrice}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-white">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="Enter your name"
                      value={paymentForm.name}
                      onChange={(e) => setPaymentForm({ ...paymentForm, name: e.target.value })}
                      className="bg-black/30 border-gray-600 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-white">
                      Phone
                    </Label>
                    <Input
                      id="phone"
                      placeholder="+91 XXXXX XXXXX"
                      value={paymentForm.phone}
                      onChange={(e) => setPaymentForm({ ...paymentForm, phone: e.target.value })}
                      className="bg-black/30 border-gray-600 text-white"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" className="text-white">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={paymentForm.email}
                    onChange={(e) => setPaymentForm({ ...paymentForm, email: e.target.value })}
                    className="bg-black/30 border-gray-600 text-white"
                  />
                </div>

                <Separator className="bg-gray-600" />

                <div>
                  <Label htmlFor="cardNumber" className="text-white">
                    Card Number
                  </Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={paymentForm.cardNumber}
                    onChange={(e) => setPaymentForm({ ...paymentForm, cardNumber: e.target.value })}
                    className="bg-black/30 border-gray-600 text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry" className="text-white">
                      Expiry Date
                    </Label>
                    <Input
                      id="expiry"
                      placeholder="MM/YY"
                      value={paymentForm.expiryDate}
                      onChange={(e) => setPaymentForm({ ...paymentForm, expiryDate: e.target.value })}
                      className="bg-black/30 border-gray-600 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv" className="text-white">
                      CVV
                    </Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      value={paymentForm.cvv}
                      onChange={(e) => setPaymentForm({ ...paymentForm, cvv: e.target.value })}
                      className="bg-black/30 border-gray-600 text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Lock className="w-4 h-4" />
                <span>Your payment is secured by 256-bit SSL encryption</span>
              </div>

              <Button
                onClick={processPayment}
                disabled={isProcessingPayment === selectedItem.id}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-4 text-lg"
              >
                {isProcessingPayment === selectedItem.id ? (
                  <>Processing Payment...</>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5 mr-2" />
                    Pay ₹{selectedItem.price} with Cashfree
                  </>
                )}
              </Button>

              <p className="text-xs text-gray-400 text-center">
                By completing this purchase, you agree to our Terms of Service and Privacy Policy. You will receive one
                secure download link via email.
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <section
        id="about"
        className="py-16 lg:py-24 bg-gradient-to-r from-purple-900/20 to-pink-900/20 backdrop-blur-sm relative z-10"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h3 className="text-4xl lg:text-6xl font-serif font-black text-white mb-6 lg:mb-8">
                ABOUT{" "}
                <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">
                  VDJ SHAAN
                </span>
              </h3>
              <p className="text-base lg:text-lg text-gray-300 mb-6 lg:mb-8 leading-relaxed font-medium">
                VDJ Shaan has ascended to the zenith of his craft, earning the prestigious title of
                <strong className="text-purple-400"> India's No. 1 VDJ</strong>. His journey has been a symphony of
                success, marked by numerous accolades and groundbreaking achievements.
              </p>
              <p className="text-base lg:text-lg text-gray-300 mb-8 lg:mb-10 leading-relaxed font-medium">
                From collaborations with musical luminaries such as{" "}
                <strong className="text-purple-400">Sonu Nigam</strong> and
                <strong className="text-purple-400"> Salim Merchant</strong> to electrifying performances across India
                and internationally, VDJ Shaan continues to push the boundaries of video DJing.
              </p>
              <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
                <div className="bg-black/40 backdrop-blur-sm p-4 lg:p-6 rounded-xl shadow-lg">
                  <h4 className="font-serif font-black text-white mb-4 text-purple-400 flex items-center">
                    <Award className="w-5 h-5 mr-2" />
                    AWARDS
                  </h4>
                  <ul className="text-gray-300 space-y-2 font-medium text-sm lg:text-base">
                    <li>Delhiites Food & Nightlife Award</li>
                    <li>Arbit Award</li>
                    <li>Parinamika Award</li>
                    <li>Times Hospitality Icons</li>
                  </ul>
                </div>
                <div className="bg-black/40 backdrop-blur-sm p-4 lg:p-6 rounded-xl shadow-lg">
                  <h4 className="font-serif font-black text-white mb-4 text-purple-400 flex items-center">
                    <Sparkles className="w-5 h-5 mr-2" />
                    COLLABORATIONS
                  </h4>
                  <ul className="text-gray-300 space-y-2 font-medium text-sm lg:text-base">
                    <li>Sonu Nigam</li>
                    <li>Salim Merchant</li>
                    <li>Bollywood Celebrities</li>
                    <li>International Artists</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              <Image
                src="/images/vdj-shaan-award.png"
                alt="VDJ Shaan with award"
                width={300}
                height={400}
                className="rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-700"
              />
              <Image
                src="/images/vdj-shaan-times-award.png"
                alt="VDJ Shaan at Times event"
                width={300}
                height={400}
                className="rounded-xl shadow-2xl mt-8 transform hover:scale-105 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 lg:mb-20">
            <h3 className="text-4xl lg:text-6xl font-serif font-black text-white mb-6">
              PRESS{" "}
              <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">
                COVERAGE
              </span>
            </h3>
            <p className="text-lg lg:text-xl text-gray-300 font-medium">Featured in leading publications</p>
          </div>

          <div className="flex justify-center">
            <Card className="max-w-3xl shadow-2xl hover:shadow-3xl transition-all duration-700 transform hover:scale-105 bg-black/40 backdrop-blur-sm border-purple-500">
              <CardContent className="p-6 lg:p-10">
                <Image
                  src="/images/bombay-times.png"
                  alt="Bombay Times featuring VDJ Shaan"
                  width={700}
                  height={500}
                  className="w-full rounded-xl shadow-lg"
                />
                <p className="text-center text-gray-300 mt-6 font-bold text-base lg:text-lg">
                  Featured in <span className="text-purple-400">BOMBAY TIMES</span> as "ICONIC VIDEO DISC JOCKEY"
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-r from-black via-purple-900 to-black border-t border-purple-500 py-12 lg:py-16 text-white relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <Image
                  src="/images/vdj-shaan-logo.png"
                  alt="VDJ Shaan Logo"
                  width={120}
                  height={40}
                  className="h-8 w-auto brightness-0 invert"
                />
              </div>
              <p className="text-gray-300 font-medium leading-relaxed text-sm lg:text-base">
                India's No 1 VDJ delivering premium music and video content with unmatched quality and exclusivity.
              </p>
            </div>

            <div>
              <h4 className="font-serif font-bold mb-6 text-purple-400 flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                QUICK LINKS
              </h4>
              <ul className="space-y-3 text-gray-300">
                <li>
                  <a href="#music" className="hover:text-purple-400 transition-colors font-medium text-sm lg:text-base">
                    Music
                  </a>
                </li>
                <li>
                  <a
                    href="#videos"
                    className="hover:text-purple-400 transition-colors font-medium text-sm lg:text-base"
                  >
                    Videos
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-purple-400 transition-colors font-medium text-sm lg:text-base">
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-purple-400 transition-colors font-medium text-sm lg:text-base"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold mb-6 text-purple-400">SUPPORT</h4>
              <ul className="space-y-3 text-gray-300">
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors font-medium text-sm lg:text-base">
                    Download Help
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors font-medium text-sm lg:text-base">
                    Payment Issues
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors font-medium text-sm lg:text-base">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition-colors font-medium text-sm lg:text-base">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold mb-6 text-purple-400">CONNECT</h4>
              <ul className="space-y-3 text-gray-300">
                <li>
                  <a
                    href="https://www.facebook.com/vdjshaan.official"
                    className="hover:text-purple-400 transition-colors font-medium text-sm lg:text-base"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/vdjshaan"
                    className="hover:text-purple-400 transition-colors font-medium text-sm lg:text-base"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com/vdjshaan"
                    className="hover:text-purple-400 transition-colors font-medium text-sm lg:text-base"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="https://youtube.com/@VDJShaan"
                    className="hover:text-purple-400 transition-colors font-medium text-sm lg:text-base"
                  >
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-300">
            <p className="font-medium text-sm lg:text-base">
              © 2024 VDJ SHAAN. All rights reserved. | India's No 1 VDJ
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
