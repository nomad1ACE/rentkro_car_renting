import { useState } from "react"
import { Button } from "../components/UI/Button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/UI/Card"
import { Input } from "../components/UI/Input"
import Navbar from "../components/Layout/Navbar"
import { Car, MapPin, Truck, Building2, Wallet, Smartphone } from "lucide-react"

// Mock Data
const MOCK_CARS = [
    { id: 1, name: "Swift Dzire", type: "Sedan", price: 1000, image: "🚗" },
    { id: 2, name: "Honda City", type: "Sedan", price: 1000, image: "🏎️" },
    { id: 3, name: "Thar", type: "SUV", price: 1000, image: "🚙" },
    { id: 4, name: "Innova Crysta", type: "SUV", price: 1000, image: "🚐" },
    { id: 5, name: "Creta", type: "SUV", price: 1000, image: "🚙" },
    { id: 6, name: "Baleno", type: "Hatchback", price: 1000, image: "🚗" },
]

const CENTRES = [
    { id: 1, name: "Downtown Hub", address: "12 MG Road, Connaught Place, New Delhi" },
    { id: 2, name: "Airport Centre", address: "Terminal 3, IGI Airport, New Delhi" },
    { id: 3, name: "South City Centre", address: "45 Saket District Centre, New Delhi" },
]

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState("browse") // 'browse' | 'rentals'
    const [selectedCar, setSelectedCar] = useState(null)
    const [startDate, setStartDate] = useState("")
    const [endDate, setEndDate] = useState("")
    const [pickupType, setPickupType] = useState("centre") // 'centre' | 'delivery'
    const [deliveryAddress, setDeliveryAddress] = useState("")
    const [selectedCentre, setSelectedCentre] = useState(CENTRES[0])
    const [upiId, setUpiId] = useState("")
    const [paymentMethod, setPaymentMethod] = useState("cash") // 'cash' | 'upi'
    const [myRentals, setMyRentals] = useState([])

    // Get today's date in YYYY-MM-DD format for min attribute
    const today = new Date().toISOString().split("T")[0]

    // Calculate rental days from date range
    const rentalDays = startDate && endDate
        ? Math.max(1, Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)))
        : 0

    const handleRentClick = (car) => {
        setSelectedCar(car)
        setStartDate(today)
        // Default end date to tomorrow
        const tomorrow = new Date()
        tomorrow.setDate(tomorrow.getDate() + 1)
        setEndDate(tomorrow.toISOString().split("T")[0])
        setPickupType("centre")
        setDeliveryAddress("")
        setSelectedCentre(CENTRES[0])
        setUpiId("")
        setPaymentMethod("cash")
    }

    const confirmRental = () => {
        if (!selectedCar || !startDate || !endDate || rentalDays <= 0) return
        if (pickupType === "delivery" && !deliveryAddress.trim()) return
        const effectivePayment = pickupType === "delivery" ? "upi" : paymentMethod
        if (effectivePayment === "upi" && !upiId.trim()) return
        const newRental = {
            id: Date.now(),
            car: selectedCar,
            days: rentalDays,
            startDate: new Date(startDate).toLocaleDateString(),
            endDate: new Date(endDate).toLocaleDateString(),
            totalCost: selectedCar.price * rentalDays,
            date: new Date().toLocaleDateString(),
            pickupType,
            address: pickupType === "centre" ? selectedCentre.address : deliveryAddress,
            centreName: pickupType === "centre" ? selectedCentre.name : null,
            paymentMethod: pickupType === "delivery" ? "UPI" : (paymentMethod === "upi" ? "UPI" : "Cash at Centre"),
            upiId: (pickupType === "delivery" || paymentMethod === "upi") ? upiId : null,
        }
        setMyRentals([newRental, ...myRentals])
        setSelectedCar(null)
        setActiveTab("rentals")
    }

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />

            <main className="flex-1 container py-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                        <p className="text-muted-foreground">Welcome back, User!</p>
                    </div>
                    <div className="flex space-x-2 bg-muted p-1 rounded-lg">
                        <Button
                            variant={activeTab === "browse" ? "default" : "ghost"}
                            onClick={() => setActiveTab("browse")}
                            size="sm"
                        >
                            Browse Cars
                        </Button>
                        <Button
                            variant={activeTab === "rentals" ? "default" : "ghost"}
                            onClick={() => setActiveTab("rentals")}
                            size="sm"
                        >
                            My Rentals ({myRentals.length})
                        </Button>
                    </div>
                </div>

                {activeTab === "browse" && (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {MOCK_CARS.map((car) => (
                            <Card key={car.id} className="flex flex-col">
                                <CardHeader>
                                    <div className="aspect-video w-full rounded-md bg-muted flex items-center justify-center text-4xl mb-4">
                                        {car.image}
                                    </div>
                                    <CardTitle>{car.name}</CardTitle>
                                    <CardDescription>{car.type} • ₹{car.price}/day</CardDescription>
                                </CardHeader>
                                <CardFooter className="mt-auto">
                                    <Button className="w-full" onClick={() => handleRentClick(car)}>
                                        Rent Now
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                )}

                {activeTab === "rentals" && (
                    <div className="space-y-6">
                        {myRentals.length === 0 ? (
                            <div className="text-center py-20 bg-muted/20 rounded-lg border border-dashed">
                                <Car className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                <h3 className="text-lg font-medium">No rentals yet</h3>
                                <p className="text-muted-foreground mb-4">Start your journey by renting a car today.</p>
                                <Button onClick={() => setActiveTab("browse")}>Browse Cars</Button>
                            </div>
                        ) : (
                            <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
                                {myRentals.map((rental) => (
                                    <Card key={rental.id}>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <div className="space-y-1">
                                                <CardTitle className="text-xl">{rental.car.name}</CardTitle>
                                                <CardDescription>Booked on {rental.date}</CardDescription>
                                            </div>
                                            <div className="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center text-2xl">
                                                {rental.car.image}
                                            </div>
                                        </CardHeader>
                                        <CardContent className="mt-4">
                                            <div className="flex justify-between items-center text-sm mb-2">
                                                <span className="text-muted-foreground">Start Date:</span>
                                                <span className="font-medium">{rental.startDate}</span>
                                            </div>
                                            <div className="flex justify-between items-center text-sm mb-2">
                                                <span className="text-muted-foreground">End Date:</span>
                                                <span className="font-medium">{rental.endDate}</span>
                                            </div>
                                            <div className="flex justify-between items-center text-sm mb-2">
                                                <span className="text-muted-foreground">Duration:</span>
                                                <span className="font-medium">{rental.days} Days</span>
                                            </div>
                                            <div className="flex justify-between items-center text-sm mb-4">
                                                <span className="text-muted-foreground">Rate:</span>
                                                <span>₹{rental.car.price}/day</span>
                                            </div>
                                            <div className="flex justify-between items-center text-sm mb-2">
                                                <span className="text-muted-foreground">{rental.pickupType === "centre" ? "Pickup Centre:" : "Delivery To:"}</span>
                                                <span className="font-medium text-right max-w-[60%] truncate" title={rental.address}>
                                                    {rental.pickupType === "centre" ? rental.centreName : rental.address}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center text-sm mb-4">
                                                <span className="text-muted-foreground">Payment:</span>
                                                <span className="font-medium flex items-center gap-1">
                                                    {rental.paymentMethod === "UPI" ? (
                                                        <><Smartphone className="h-3 w-3" /> UPI ({rental.upiId})</>
                                                    ) : (
                                                        <><Wallet className="h-3 w-3" /> Cash at Centre</>
                                                    )}
                                                </span>
                                            </div>
                                            <div className="pt-4 border-t flex justify-between items-center">
                                                <span className="font-bold">Total Paid:</span>
                                                <span className="text-lg font-bold text-primary">₹{rental.totalCost}</span>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </main>

            {/* Booking Modal (Simplified as a localized overlay for now) */}
            {selectedCar && (
                <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <Card className="w-full max-w-md shadow-2xl relative max-h-[90vh] flex flex-col">
                        <CardHeader className="shrink-0">
                            <CardTitle>Rent {selectedCar.name}</CardTitle>
                            <CardDescription>Select your rental dates to proceed.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 overflow-y-auto">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Start Date</label>
                                <Input
                                    type="date"
                                    min={today}
                                    value={startDate}
                                    onChange={(e) => {
                                        setStartDate(e.target.value)
                                        // If end date is before new start date, reset it
                                        if (endDate && e.target.value > endDate) {
                                            setEndDate("")
                                        }
                                    }}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">End Date</label>
                                <Input
                                    type="date"
                                    min={startDate || today}
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                />
                            </div>

                            {/* Pickup Type Selection */}
                            <div className="space-y-3">
                                <label className="text-sm font-medium">Pickup Method</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setPickupType("centre")}
                                        className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all cursor-pointer ${pickupType === "centre"
                                            ? "border-primary bg-primary/10 text-primary"
                                            : "border-muted hover:border-muted-foreground/30"
                                            }`}
                                    >
                                        <Building2 className="h-5 w-5" />
                                        <span className="text-xs font-medium">Centre Pickup</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setPickupType("delivery")}
                                        className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all cursor-pointer ${pickupType === "delivery"
                                            ? "border-primary bg-primary/10 text-primary"
                                            : "border-muted hover:border-muted-foreground/30"
                                            }`}
                                    >
                                        <Truck className="h-5 w-5" />
                                        <span className="text-xs font-medium">Home Delivery</span>
                                    </button>
                                </div>
                            </div>

                            {/* Centre Pickup: show nearest centre selector */}
                            {pickupType === "centre" && (
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Nearest Centre</label>
                                    <div className="space-y-2">
                                        {CENTRES.map((centre) => (
                                            <button
                                                key={centre.id}
                                                type="button"
                                                onClick={() => setSelectedCentre(centre)}
                                                className={`w-full text-left p-3 rounded-lg border transition-all cursor-pointer ${selectedCentre.id === centre.id
                                                    ? "border-primary bg-primary/5"
                                                    : "border-muted hover:border-muted-foreground/30"
                                                    }`}
                                            >
                                                <div className="flex items-start gap-2">
                                                    <MapPin className={`h-4 w-4 mt-0.5 shrink-0 ${selectedCentre.id === centre.id ? "text-primary" : "text-muted-foreground"
                                                        }`} />
                                                    <div>
                                                        <p className="text-sm font-medium">{centre.name}</p>
                                                        <p className="text-xs text-muted-foreground">{centre.address}</p>
                                                    </div>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Home Delivery: show address input */}
                            {pickupType === "delivery" && (
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Delivery Address</label>
                                    <Input
                                        type="text"
                                        placeholder="Enter your full delivery address"
                                        value={deliveryAddress}
                                        onChange={(e) => setDeliveryAddress(e.target.value)}
                                    />
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                        <Truck className="h-3 w-3" /> Vehicle will be delivered to your doorstep
                                    </p>
                                </div>
                            )}

                            {/* Payment Method */}
                            <div className="space-y-3">
                                <label className="text-sm font-medium">Payment Method</label>
                                {pickupType === "centre" ? (
                                    <>
                                        <div className="grid grid-cols-2 gap-2">
                                            <button
                                                type="button"
                                                onClick={() => { setPaymentMethod("cash"); setUpiId(""); }}
                                                className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all cursor-pointer ${paymentMethod === "cash"
                                                        ? "border-green-500 bg-green-500/10 text-green-700"
                                                        : "border-muted hover:border-muted-foreground/30"
                                                    }`}
                                            >
                                                <Wallet className="h-5 w-5" />
                                                <span className="text-xs font-medium">Cash at Centre</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setPaymentMethod("upi")}
                                                className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all cursor-pointer ${paymentMethod === "upi"
                                                        ? "border-purple-500 bg-purple-500/10 text-purple-700"
                                                        : "border-muted hover:border-muted-foreground/30"
                                                    }`}
                                            >
                                                <Smartphone className="h-5 w-5" />
                                                <span className="text-xs font-medium">Pay via UPI</span>
                                            </button>
                                        </div>
                                        {paymentMethod === "upi" && (
                                            <Input
                                                type="text"
                                                placeholder="Enter your UPI ID (e.g. name@upi)"
                                                value={upiId}
                                                onChange={(e) => setUpiId(e.target.value)}
                                            />
                                        )}
                                    </>
                                ) : (
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-3 p-3 rounded-lg border border-purple-500/30 bg-purple-500/10">
                                            <div className="h-9 w-9 rounded-full bg-purple-500/15 flex items-center justify-center">
                                                <Smartphone className="h-4 w-4 text-purple-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium">Pay via UPI</p>
                                                <p className="text-xs text-muted-foreground">Payment before delivery</p>
                                            </div>
                                        </div>
                                        <Input
                                            type="text"
                                            placeholder="Enter your UPI ID (e.g. name@upi)"
                                            value={upiId}
                                            onChange={(e) => setUpiId(e.target.value)}
                                        />
                                    </div>
                                )}
                            </div>
                            <div className="bg-muted p-4 rounded-lg space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span>Rate per day</span>
                                    <span>₹{selectedCar.price}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span>Duration</span>
                                    <span>{rentalDays > 0 ? `${rentalDays} days` : "—"}</span>
                                </div>
                                <div className="border-t pt-2 flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span className="text-primary">₹{rentalDays > 0 ? selectedCar.price * rentalDays : 0}</span>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex space-x-2 shrink-0 mt-4">
                            <Button variant="outline" className="flex-1" onClick={() => setSelectedCar(null)}>Cancel</Button>
                            <Button className="flex-1" onClick={confirmRental} disabled={
                                rentalDays <= 0 ||
                                (pickupType === "delivery" && (!deliveryAddress.trim() || !upiId.trim())) ||
                                (pickupType === "centre" && paymentMethod === "upi" && !upiId.trim())
                            }>
                                {(pickupType === "delivery" || paymentMethod === "upi") ? "Pay & Confirm" : "Confirm Booking"}
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            )}
        </div>
    )
}
