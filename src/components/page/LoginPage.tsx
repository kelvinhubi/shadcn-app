import LoginForm from "@/components/ui/LoginForm";
import { Outlet } from "react-router-dom";

export default function LoginPage() {
    return (
        <div>
            <LoginForm />
            <Outlet />
        </div>
    );
}