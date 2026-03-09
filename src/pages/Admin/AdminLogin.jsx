import { Button } from "../../components/UI/Button"
import { Input } from "../../components/UI/Input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../components/UI/Card"
import { Link, useNavigate } from "react-router-dom"
import { ShieldCheck } from "lucide-react"
import { useState } from "react"

const ADMIN_CREDENTIALS = {
    email: "admin@renkro.com",
    password: "admin123",
}

export default function AdminLogin() {
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const handleLogin = (e) => {
        e.preventDefault()
        if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
            localStorage.setItem("adminAuth", "true")
            navigate("/admin/dashboard")
        } else {
            setError("Invalid admin credentials. Please try again.")
        }
    }

    return (
        <div className="flex h-screen items-center justify-center bg-muted/40 px-4">
            <Card className="w-full max-w-md">
                <CardHeader className="space-y-1 text-center">
                    <div className="flex justify-center mb-4">
                        <div className="h-14 w-14 rounded-full bg-primary/15 flex items-center justify-center">
                            <ShieldCheck className="h-7 w-7 text-primary" />
                        </div>
                    </div>
                    <CardTitle className="text-2xl font-bold">Admin Login</CardTitle>
                    <CardDescription>
                        Sign in to the admin panel to manage bookings & fleet
                        <br />
                        <span className="text-xs text-muted-foreground mt-1 inline-block">
                            Demo: admin@renkro.com / admin123
                        </span>
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <form onSubmit={handleLogin}>
                        {error && (
                            <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg mb-4 text-center">
                                {error}
                            </div>
                        )}
                        <div className="space-y-2">
                            <label htmlFor="admin-email" className="text-sm font-medium leading-none">Email</label>
                            <Input
                                id="admin-email"
                                placeholder="admin@renkro.com"
                                type="email"
                                value={email}
                                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                                required
                            />
                        </div>
                        <div className="space-y-2 mt-4">
                            <label htmlFor="admin-password" className="text-sm font-medium leading-none">Password</label>
                            <Input
                                id="admin-password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => { setPassword(e.target.value); setError(""); }}
                                required
                            />
                        </div>
                        <Button className="w-full mt-6" type="submit">
                            <ShieldCheck className="h-4 w-4 mr-2" />
                            Sign In as Admin
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                    <p className="px-8 text-center text-sm text-muted-foreground">
                        Not an admin?{" "}
                        <Link to="/login" className="underline underline-offset-4 hover:text-primary">
                            User Login
                        </Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    )
}
