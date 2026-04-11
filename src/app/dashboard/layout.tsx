import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/actions/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Get profile for display name
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .single();

  const displayName = profile?.full_name || user.email?.split("@")[0] || "User";

  return (
    <div className="flex min-h-screen flex-col">
      <header className="dash-header">
        <div className="shell flex items-center justify-between py-3">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="text-sm font-semibold tracking-[0.28em] text-[var(--ink-soft)] uppercase">
              Gym Buddy
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-3 sm:flex">
              <Link
                href="/dashboard"
                className="dash-nav-link"
              >
                Dashboard
              </Link>
              <Link
                href="/dashboard/workout"
                className="dash-nav-link"
              >
                Today
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <div className="user-avatar">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <form action={logout}>
                <button type="submit" className="btn-ghost text-xs">
                  Log out
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 flex-col">{children}</div>
    </div>
  );
}
