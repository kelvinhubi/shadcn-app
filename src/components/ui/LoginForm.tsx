import * as React from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"

const useStates = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    return [formData, setFormData] as const;
}


export default function LoginForm() {
    const navigate = useNavigate();
    const [formData, setFormData] = useStates();
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData, // Spread the existing data
            [e.target.name]: e.target.value // Dynamically update the specific field being typed in
        });
    };
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Your authentication logic goes here!
        console.log(e.target);
        const formDatas = new FormData(e.target as HTMLFormElement);
        console.log(formDatas.get("email"), formDatas.get("password"));
        debugger;
        if (formDatas.get("password") === "passwordsamp" && formDatas.get("email") === "user@example.com") {
            console.log("Login successful!");
            navigate("/data"); // Redirect to the data page after successful login
        } else {
            console.log("Invalid credentials.");
        }
    };

    return (
        // The outer div centers the card on the screen
        <div className="flex min-h-screen items-center justify-center p-4 bg-muted/30">
            <Card className="w-full max-w-sm">

                <CardHeader>
                    <CardTitle className="text-2xl" style={{ fontWeight: "Bold", textAlign: "center" }}>Login</CardTitle>
                    <CardDescription>
                        {formData.email}
                        Enter your email below to login to your account.
                    </CardDescription>
                </CardHeader>

                <form onSubmit={handleSubmit}>
                    <CardContent className="grid gap-4">
                        {/* Email Field */}
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="m@example.com"
                                required
                                value={formData.email}
                                maxLength={200}
                                onChange={handleChange}
                            />
                        </div>

                        {/* Password Field */}
                        <div className="grid gap-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password">Password</Label>
                                {/* Optional Forgot Password Link */}
                                <Link to="/forgot-password" className="text-sm text-muted-foreground hover:underline">
                                    Forgot password?
                                </Link>
                            </div>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="********"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </CardContent>

                    <CardFooter className="flex flex-col gap-4">
                        <Button className="w-full" type="submit">
                            Sign In
                        </Button>

                        {/* Optional Sign up link */}
                        <div className="text-sm text-center text-muted-foreground">
                            Don't have an account?{" "}
                            <Link to="/sign-up" className="underline text-foreground">
                                Sign up
                            </Link>
                        </div>
                    </CardFooter>
                </form>

            </Card>
        </div>
    )
}