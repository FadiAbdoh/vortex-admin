import { Metadata } from "next";
import UpdateUserForm from "./UpdateUserForm";
import { MdAdminPanelSettings, MdArrowBack, MdCalendarToday, MdEmail, MdPerson, MdPhone } from "react-icons/md";
import Link from "next/link";
import { FadeIn } from "@/app/components/MotionPrimitives";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import { fetchUserById } from "@/app/lib/data";

export const metadata: Metadata = {
    title: "Vortex Admin - User Details",
};

async function SingleUserContent({ params }: { params: Promise<{ id: string }> }) {

    const { id } = await params
    const user = await fetchUserById(id)

    if (!user) {
        notFound();
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* left side */}
            <div className="lg:col-span-4 p-5 rounded-xl bg-card border border-border shadow-xs flex flex-col items-center text-center gap-4">
                <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-primary/30 shadow-sm">
                    <Image
                        src={user.img || "/noavatar.png"}
                        alt={user.username}
                        fill
                        sizes="112px"
                        className="object-cover"
                    />
                </div>
                {/* name & id */}
                <div>
                    <h2 className="text-lg font-bold text-foreground">{user.username}</h2>
                    <p className="text-xs text-muted-foreground font-mono mt-0.5">
                        ID: #{user.id}
                    </p>
                </div>
                {/* admin & active */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                    <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium ${user.isAdmin
                            ? "bg-primary/15 text-primary"
                            : "bg-muted text-muted-foreground"
                            }`}
                    >
                        {user.isAdmin ? (
                            <MdAdminPanelSettings className="text-sm" />
                        ) : (
                            <MdPerson className="text-sm" />
                        )}
                        {user.isAdmin ? "Admin" : "Client"}
                    </span>

                    <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${user.isActive
                            ? "bg-success/15 text-success"
                            : "bg-danger/15 text-danger"
                            }`}
                    >
                        <span
                            className={`w-1.5 h-1.5 rounded-full ${user.isActive ? "bg-success" : "bg-danger"
                                }`}
                        />
                        {user.isActive ? "Active" : "Passive"}
                    </span>
                </div>
                {/* other info */}
                <div className="w-full border-t border-border pt-4 flex flex-col gap-2.5 text-left text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <MdEmail className="text-base text-primary shrink-0" />
                        <span className="truncate">{user.email}</span>
                    </div>
                    {user.phone && (
                        <div className="flex items-center gap-2">
                            <MdPhone className="text-base text-primary shrink-0" />
                            <span>{user.phone}</span>
                        </div>
                    )}
                    <div className="flex items-center gap-2">
                        <MdCalendarToday className="text-base text-primary shrink-0" />
                        <span>Joined on {user.createdAt}</span>
                    </div>
                </div>
            </div>
            {/* right side */}
            <div className="lg:col-span-8 p-5 sm:p-6 rounded-xl bg-card border border-border shadow-xs flex flex-col gap-5">
                <div className="border-b border-border pb-4">
                    <h3 className="text-base font-bold text-foreground">
                        Edit User Information
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                        Update account details, permissions, or status below.
                    </p>
                </div>

                <UpdateUserForm user={user} />
            </div>


        </div>
    );
}

export default function SingleUserPage({ params }: { params: Promise<{ id: string }> }) {
    return (
        <FadeIn className="flex flex-col gap-5">
            {/* header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-lg font-bold text-foreground">User Profile</h1>
                    <p className="text-xs text-muted-foreground">
                        View and manage individual user account settings.
                    </p>
                </div>

                <Link
                    href="/dashboard/users"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-card hover:bg-muted text-foreground border border-border transition-colors shadow-xs"
                >
                    <MdArrowBack className="text-sm" />
                    <span>Back to Users</span>
                </Link>
            </div>

            <Suspense
                fallback={
                    <div className="h-96 w-full rounded-xl bg-card border border-border animate-pulse" />
                }
            >
                <SingleUserContent params={params} />
            </Suspense>
        </FadeIn>
    )
}