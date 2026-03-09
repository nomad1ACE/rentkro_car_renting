import { Button } from "../components/UI/Button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/UI/Card"
import { CheckCircle, Shield, Zap } from "lucide-react"
import { Link } from "react-router-dom"
import Navbar from "../components/Layout/Navbar"
import Footer from "../components/Layout/Footer"

export default function Landing() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-background to-secondary/20">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center space-y-4 text-center">
                            <div className="space-y-2">
                                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                                    car renkro
                                </h1>
                                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                                    The smartest way to find, rent, and manage your dream car. Experience seamless automotive services.
                                </p>
                            </div>
                            <div className="space-x-4">
                                <Link to="/signup">
                                    <Button size="lg">Get Started</Button>
                                </Link>
                                <Link to="/features">
                                    <Button variant="outline" size="lg">Learn More</Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
                    <div className="container px-4 md:px-6">
                        <div className="grid gap-10 sm:px-10 md:gap-16 md:grid-cols-3">
                            <div className="space-y-2">
                                <Zap className="h-8 w-8 text-primary" />
                                <h3 className="text-xl font-bold">Fast & Efficient</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Quick processing and instant approval for services.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <Shield className="h-8 w-8 text-primary" />
                                <h3 className="text-xl font-bold">Secure & Reliable</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Top-notch security for your data and transactions.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <CheckCircle className="h-8 w-8 text-primary" />
                                <h3 className="text-xl font-bold">Verified Dealers</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Access to a network of trusted and verified car dealers.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center justify-center space-y-4 text-center">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Featured Cars</h2>
                                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                                    Explore our top picks for the month.
                                </p>
                            </div>
                        </div>
                        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3">
                            {[1, 2, 3].map((i) => (
                                <Card key={i}>
                                    <CardHeader>
                                        <div className="aspect-video w-full rounded-md bg-gray-100 object-cover mb-4 flex items-center justify-center text-gray-400">
                                            Image Placeholder
                                        </div>
                                        <CardTitle>Model {String.fromCharCode(87 + i)}</CardTitle>
                                        <CardDescription>Performance & Luxury</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground mb-4">Starting at $XX,XXX</p>
                                        <Button className="w-full">View Details</Button>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}
