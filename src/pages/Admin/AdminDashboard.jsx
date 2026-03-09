import { useState, useEffect } from "react"
import { Button } from "../../components/UI/Button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/UI/Card"
import { useNavigate } from "react-router-dom"
import {
    Car, ShieldCheck, LogOut, Users, IndianRupee,
    CalendarDays, MapPin, Truck, Building2, Wallet,
    Smartphone, CheckCircle2, Clock, XCircle
} from "lucide-react"

// Demo bookings to simulate admin view
const DEMO_BOOKINGS = [
    {
        id: 1,
        user: "Rahul Sharma",
        email: "rahul@example.com",
        car: { name: "Swift Dzire", type: "Sedan", price: 1000, image: "🚗" },
        days: 3,
        startDate: "2/19/2026",
        endDate: "2/22/2026",
        totalCost: 3000,
        pickupType: "centre",
        centreName: "Downtown Hub",
        address: "12 MG Road, Connaught Place, New Delhi",
        paymentMethod: "Cash at Centre",
        upiId: null,
        status: "confirmed",
        date: "2/18/2026",
    },
    {
        id: 2,
        user: "Priya Patel",
        email: "priya@example.com",
        car: { name: "Thar", type: "SUV", price: 1000, image: "🚙" },
        days: 5,
        startDate: "2/20/2026",
        endDate: "2/25/2026",
        totalCost: 5000,
        pickupType: "delivery",
        centreName: null,
        address: "42 Sector 15, Gurgaon, Haryana",
        paymentMethod: "UPI",
        upiId: "priya@upi",
        status: "pending",
        date: "2/18/2026",
    },
    {
        id: 3,
        user: "Amit Kumar",
        email: "amit@example.com",
        car: { name: "Honda City", type: "Sedan", price: 1000, image: "🏎️" },
        days: 2,
        startDate: "2/18/2026",
        endDate: "2/20/2026",
        totalCost: 2000,
        pickupType: "centre",
        centreName: "Airport Centre",
        address: "Terminal 3, IGI Airport, New Delhi",
        paymentMethod: "UPI",
        upiId: "amit@paytm",
        status: "active",
        date: "2/17/2026",
    },
    {
        id: 4,
        user: "Sneha Gupta",
        email: "sneha@example.com",
        car: { name: "Creta", type: "SUV", price: 1000, image: "🚙" },
        days: 7,
        startDate: "2/10/2026",
        endDate: "2/17/2026",
        totalCost: 7000,
        pickupType: "delivery",
        centreName: null,
        address: "88 Lajpat Nagar, New Delhi",
        paymentMethod: "UPI",
        upiId: "sneha@upi",
        status: "completed",
        date: "2/9/2026",
    },
]

const STATUS_CONFIG = {
    pending: { label: "Pending", color: "bg-yellow-500/15 text-yellow-700", icon: Clock },
    confirmed: { label: "Confirmed", color: "bg-blue-500/15 text-blue-700", icon: CheckCircle2 },
    active: { label: "Active", color: "bg-green-500/15 text-green-700", icon: Car },
    completed: { label: "Completed", color: "bg-gray-500/15 text-gray-600", icon: CheckCircle2 },
    cancelled: { label: "Cancelled", color: "bg-red-500/15 text-red-700", icon: XCircle },
}

export default function AdminDashboard() {
    const navigate = useNavigate()
    const [bookings, setBookings] = useState(DEMO_BOOKINGS)
    const [activeFilter, setActiveFilter] = useState("all")

    useEffect(() => {
        const isAdmin = localStorage.getItem("adminAuth")
        if (!isAdmin) {
            navigate("/admin")
        }
    }, [navigate])

    const handleLogout = () => {
        localStorage.removeItem("adminAuth")
        navigate("/admin")
    }

    const updateStatus = (bookingId, newStatus) => {
        setBookings(bookings.map(b =>
            b.id === bookingId ? { ...b, status: newStatus } : b
        ))
    }

    const filteredBookings = activeFilter === "all"
        ? bookings
        : bookings.filter(b => b.status === activeFilter)

    // Stats
    const totalRevenue = bookings.reduce((sum, b) => sum + b.totalCost, 0)
    const activeBookings = bookings.filter(b => b.status === "active" || b.status === "confirmed").length
    const pendingBookings = bookings.filter(b => b.status === "pending").length
    const totalBookings = bookings.length

    const filters = [
        { key: "all", label: "All" },
        { key: "pending", label: "Pending" },
        { key: "confirmed", label: "Confirmed" },
        { key: "active", label: "Active" },
        { key: "completed", label: "Completed" },
        { key: "cancelled", label: "Cancelled" },
    ]

    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Admin Navbar */}
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-14 items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <ShieldCheck className="h-6 w-6 text-primary" />
                        <span className="font-bold">renkro Admin</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={handleLogout}>
                        <LogOut className="h-4 w-4 mr-2" />
                        Logout
                    </Button>
                </div>
            </header>

            <main className="flex-1 container py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
                    <p className="text-muted-foreground">Manage bookings, fleet, and operations.</p>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Bookings</p>
                                    <p className="text-3xl font-bold">{totalBookings}</p>
                                </div>
                                <div className="h-12 w-12 rounded-full bg-primary/15 flex items-center justify-center">
                                    <CalendarDays className="h-6 w-6 text-primary" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Active Bookings</p>
                                    <p className="text-3xl font-bold">{activeBookings}</p>
                                </div>
                                <div className="h-12 w-12 rounded-full bg-green-500/15 flex items-center justify-center">
                                    <Car className="h-6 w-6 text-green-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Pending Approval</p>
                                    <p className="text-3xl font-bold">{pendingBookings}</p>
                                </div>
                                <div className="h-12 w-12 rounded-full bg-yellow-500/15 flex items-center justify-center">
                                    <Clock className="h-6 w-6 text-yellow-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                                    <p className="text-3xl font-bold">₹{totalRevenue.toLocaleString()}</p>
                                </div>
                                <div className="h-12 w-12 rounded-full bg-purple-500/15 flex items-center justify-center">
                                    <IndianRupee className="h-6 w-6 text-purple-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-6 flex-wrap">
                    {filters.map(f => (
                        <Button
                            key={f.key}
                            variant={activeFilter === f.key ? "default" : "outline"}
                            size="sm"
                            onClick={() => setActiveFilter(f.key)}
                        >
                            {f.label}
                            {f.key !== "all" && (
                                <span className="ml-1.5 text-xs opacity-70">
                                    ({bookings.filter(b => b.status === f.key).length})
                                </span>
                            )}
                        </Button>
                    ))}
                </div>

                {/* Bookings List */}
                <div className="space-y-4">
                    {filteredBookings.length === 0 ? (
                        <div className="text-center py-16 bg-muted/20 rounded-lg border border-dashed">
                            <CalendarDays className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-medium">No bookings found</h3>
                            <p className="text-muted-foreground">No bookings match the selected filter.</p>
                        </div>
                    ) : (
                        filteredBookings.map(booking => {
                            const statusConf = STATUS_CONFIG[booking.status]
                            const StatusIcon = statusConf.icon
                            return (
                                <Card key={booking.id}>
                                    <CardContent className="p-6">
                                        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                                            {/* Car Info */}
                                            <div className="flex items-center gap-4 lg:w-1/4">
                                                <div className="h-12 w-12 bg-muted rounded-lg flex items-center justify-center text-2xl shrink-0">
                                                    {booking.car.image}
                                                </div>
                                                <div>
                                                    <p className="font-semibold">{booking.car.name}</p>
                                                    <p className="text-xs text-muted-foreground">{booking.car.type} • ₹{booking.car.price}/day</p>
                                                </div>
                                            </div>

                                            {/* User Info */}
                                            <div className="lg:w-1/5">
                                                <div className="flex items-center gap-2">
                                                    <Users className="h-3.5 w-3.5 text-muted-foreground" />
                                                    <p className="text-sm font-medium">{booking.user}</p>
                                                </div>
                                                <p className="text-xs text-muted-foreground ml-5">{booking.email}</p>
                                            </div>

                                            {/* Dates & Details */}
                                            <div className="lg:w-1/4 space-y-1">
                                                <div className="flex items-center gap-2 text-xs">
                                                    <CalendarDays className="h-3.5 w-3.5 text-muted-foreground" />
                                                    <span>{booking.startDate} → {booking.endDate}</span>
                                                    <span className="text-muted-foreground">({booking.days}d)</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-xs">
                                                    {booking.pickupType === "centre" ? (
                                                        <><Building2 className="h-3.5 w-3.5 text-muted-foreground" /><span>{booking.centreName}</span></>
                                                    ) : (
                                                        <><Truck className="h-3.5 w-3.5 text-muted-foreground" /><span className="truncate max-w-[200px]" title={booking.address}>{booking.address}</span></>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs">
                                                    {booking.paymentMethod === "UPI" ? (
                                                        <><Smartphone className="h-3.5 w-3.5 text-muted-foreground" /><span>UPI ({booking.upiId})</span></>
                                                    ) : (
                                                        <><Wallet className="h-3.5 w-3.5 text-muted-foreground" /><span>Cash at Centre</span></>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Amount & Status */}
                                            <div className="lg:w-1/6 flex flex-col items-start lg:items-center gap-2">
                                                <p className="text-lg font-bold text-primary">₹{booking.totalCost.toLocaleString()}</p>
                                                <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${statusConf.color}`}>
                                                    <StatusIcon className="h-3 w-3" />
                                                    {statusConf.label}
                                                </span>
                                            </div>

                                            {/* Actions */}
                                            <div className="lg:w-auto flex gap-2 lg:ml-auto flex-wrap">
                                                {booking.status === "pending" && (
                                                    <>
                                                        <Button size="sm" onClick={() => updateStatus(booking.id, "confirmed")}>
                                                            <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Approve
                                                        </Button>
                                                        <Button size="sm" variant="destructive" onClick={() => updateStatus(booking.id, "cancelled")}>
                                                            <XCircle className="h-3.5 w-3.5 mr-1" /> Reject
                                                        </Button>
                                                    </>
                                                )}
                                                {booking.status === "confirmed" && (
                                                    <Button size="sm" onClick={() => updateStatus(booking.id, "active")}>
                                                        <Car className="h-3.5 w-3.5 mr-1" /> Mark Active
                                                    </Button>
                                                )}
                                                {booking.status === "active" && (
                                                    <Button size="sm" onClick={() => updateStatus(booking.id, "completed")}>
                                                        <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Complete
                                                    </Button>
                                                )}
                                                {(booking.status === "confirmed" || booking.status === "active") && (
                                                    <Button size="sm" variant="outline" onClick={() => updateStatus(booking.id, "cancelled")}>
                                                        <XCircle className="h-3.5 w-3.5 mr-1" /> Cancel
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )
                        })
                    )}
                </div>
            </main>
        </div>
    )
}
