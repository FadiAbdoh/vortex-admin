import type { Metadata } from "next";
import { FadeIn } from "@/app/components/MotionPrimitives";
import LoginForm from "./LoginForm";
import BrandLogo from "@/app/components/BrandLogo/BrandLogo";
import Link from "next/link";
import { MdArrowBack } from "react-icons/md";

export const metadata: Metadata = {
    title: "Vortex Admin - Login",
    description: "Sign in to access the Vortex Admin Dashboard.",
};

export default function LoginPage() {
    return (
        <div className="min-h-screen w-full bg-background text-foreground flex items-center justify-center p-4 relative overflow-hidden">
            {/* b l */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
            />

            <FadeIn className="w-full max-w-md relative z-10">
                <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border shadow-lg flex flex-col gap-6">
                    {/* logo */}
                    <div className="flex flex-col items-center text-center gap-3">
                        <BrandLogo />
                        <div>
                            <h1 className="text-xl font-bold text-foreground">
                                Welcome Back
                            </h1>
                            <p className="text-xs text-muted-foreground mt-1">
                                Sign in with your account or test roles instantly below.
                            </p>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <MdArrowBack />
                            <span>Back to Home</span>
                        </Link>
                    </div>

                    {/* */}
                    <LoginForm />
                </div>
            </FadeIn>
        </div>
    );
}