import { cache, Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { auth } from "@/auth";
import ThemeToggle from "@/app/components/ThemeToggle";
import {
  MdArrowForward,
  MdDashboard,
  MdLogin,
  MdSecurity,
  MdStorage,
  MdVerifiedUser,
} from "react-icons/md";

// Reuse the session result within this server request.
const getSession = cache(async () => {
  await connection();
  return auth();
});

// Header authentication button
async function HeaderAuthButton() {
  const session = await getSession();

  return (
    <Link
      href={session?.user ? "/dashboard" : "/login"}
      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity shadow-xs"
    >
      {session?.user ? (
        <>
          <MdDashboard className="text-base" />
          <span>Dashboard</span>
        </>
      ) : (
        <>
          <MdLogin className="text-base" />
          <span>Sign In</span>
        </>
      )}
    </Link>
  );
}

// Hero authentication button
async function HeroAuthButton() {
  const session = await getSession();

  return (
    <Link
      href={session?.user ? "/dashboard" : "/login"}
      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm"
    >
      {session?.user ? (
        <>
          <MdDashboard className="text-lg" />
          <span>Continue as {session.user.username ?? "User"}</span>
          <MdArrowForward className="text-base" />
        </>
      ) : (
        <>
          <span>Launch Interactive Demo</span>
          <MdArrowForward className="text-base" />
        </>
      )}
    </Link>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Header */}
      <header className="w-full max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-primary text-primary-foreground font-black flex items-center justify-center text-lg shadow-xs">
            V
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight">Vortex</span>
            <span className="text-primary font-bold">.</span>
          </div>
        </Link>

        <nav className="flex items-center gap-3">
          <ThemeToggle />

          <Suspense
            fallback={
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs sm:text-sm font-semibold opacity-80 shadow-xs"
              >
                <MdLogin className="text-base" />
                <span>Sign In</span>
              </Link>
            }
          >
            <HeaderAuthButton />
          </Suspense>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center max-w-4xl mx-auto w-full">
        {/* Hero Section */}
        <section className="flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-6">
            <MdVerifiedUser className="text-sm" />
            <span>Full-Stack Next.js & MongoDB SaaS Admin Panel</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Take Control of Your
            <span className="text-primary"> Digital Empire.</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
            A modern, production-grade admin dashboard built with Next.js,
            TypeScript, and MongoDB Atlas — featuring strict Role-Based Access
            Control (RBAC) and Auth.js v5 security.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Suspense
              fallback={
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold opacity-80 shadow-sm"
                >
                  <span>Launch Interactive Demo</span>
                  <MdArrowForward className="text-base" />
                </Link>
              }
            >
              <HeroAuthButton />
            </Suspense>
          </div>
        </section>

        {/* Features Section */}
        <section className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full text-left">
          <div className="p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center mb-3">
              <MdSecurity className="text-xl" />
            </div>
            <h2 className="font-bold text-sm text-foreground">
              Advanced Security
            </h2>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
              Role-based access control and secure authentication powered by
              Auth.js v5.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border hover:border-success/40 transition-colors shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-success/15 text-success flex items-center justify-center mb-3">
              <MdStorage className="text-xl" />
            </div>
            <h2 className="font-bold text-sm text-foreground">
              Powerful Database
            </h2>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
              MongoDB Atlas and Mongoose for reliable data management and CRUD
              operations.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border hover:border-warning/40 transition-colors shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-warning/15 text-warning flex items-center justify-center mb-3">
              <MdDashboard className="text-xl" />
            </div>
            <h2 className="font-bold text-sm text-foreground">
              Modern Experience
            </h2>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
              A responsive dashboard with a clean interface and seamless
              dark/light theme support.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}