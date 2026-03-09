import { Button } from "../../components/UI/Button"
import { Input } from "../../components/UI/Input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../components/UI/Card"
import { Link, useNavigate } from "react-router-dom"
import { Car } from "lucide-react"

export default function Signup() {
    const navigate = useNavigate()

    const handleSignup = (e) => {
        e.preventDefault()
        // Mimic signup delay or logic
        navigate("/dashboard")
    }

    return (
        <div className="flex h-screen items-center justify-center bg-muted/40 px-4">
            <Card className="w-full max-w-md">
                <CardHeader className="space-y-1 text-center">
                    <div className="flex justify-center mb-4">
                        <Car className="h-10 w-10 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
                    <CardDescription>
                        Enter your information to create an account
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <form onSubmit={handleSignup}>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="space-y-2">
                                <label htmlFor="first-name" className="text-sm font-medium leading-none">First name</label>
                                <Input id="first-name" placeholder="John" required />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="last-name" className="text-sm font-medium leading-none">Last name</label>
                                <Input id="last-name" placeholder="Doe" required />
                            </div>
                        </div>
                        <div className="space-y-2 mb-4">
                            <label htmlFor="email" className="text-sm font-medium leading-none">Email</label>
                            <Input id="email" placeholder="m@example.com" type="email" required />
                        </div>
                        <div className="space-y-2 mb-6">
                            <label htmlFor="password" className="text-sm font-medium leading-none">Password</label>
                            <Input id="password" type="password" required />
                        </div>
                        <Button className="w-full" type="submit">Create account</Button>
                    </form>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                    <p className="px-8 text-center text-sm text-muted-foreground">
                        Already have an account?{" "}
                        <Link to="/login" className="underline underline-offset-4 hover:text-primary">
                            Sign in
                        </Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    )
}
