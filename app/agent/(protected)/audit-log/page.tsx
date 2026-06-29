import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatTanggalWaktu } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Audit Log",
};

export default async function AuditLogPage() {
  const supabase = await createClient();
  const { data: { user: authUser } } = await supabase.auth.getUser();

  if (!authUser) redirect("/agent/login");

  const { data: userData } = await supabase
    .from("users")
    .select("role")
    .eq("id", authUser.id)
    .single();

  if (userData?.role !== "superadmin") {
    redirect("/agent/dashboard");
  }

  const { data: logs } = await supabase
    .from("audit_logs")
    .select("*, user:users(full_name, email)")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      <div>
        <h1 className="text-2xl font-bold text-primary-black">Audit Log</h1>
        <p className="text-sm text-dark-gray mt-1">
          Riwayat aktivitas sistem
        </p>
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-soft-gray">
                <th className="px-4 py-3 text-left text-xs font-semibold text-dark-gray uppercase tracking-wider">User</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-dark-gray uppercase tracking-wider">Aksi</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-dark-gray uppercase tracking-wider">Entity</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-dark-gray uppercase tracking-wider">Sebelum</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-dark-gray uppercase tracking-wider">Sesudah</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-dark-gray uppercase tracking-wider">Waktu</th>
              </tr>
            </thead>
            <tbody>
              {(logs || []).length > 0 ? (
                (logs || []).map((log: Record<string, unknown>) => {
                  const user = log.user as Record<string, string> | null;
                  return (
                    <tr key={log.id as string} className="border-b border-border/50 hover:bg-accent-gold/3 transition-colors">
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium text-primary-black text-sm">
                            {user?.full_name || "System"}
                          </p>
                          <p className="text-xs text-dark-gray">{user?.email || ""}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                          log.action === "CREATE"
                            ? "bg-status-in-stock-bg text-status-in-stock"
                            : log.action === "UPDATE"
                            ? "bg-blue-50 text-blue-600"
                            : log.action === "DELETE"
                            ? "bg-status-sold-out-bg text-status-sold-out"
                            : "bg-muted text-muted-foreground"
                        }`}>
                          {log.action as string}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-dark-gray capitalize">{log.entity as string}</td>
                      <td className="px-4 py-3">
                        {log.old_data ? (
                          <details className="cursor-pointer">
                            <summary className="text-xs text-dark-gray hover:text-primary-black">
                              Lihat data
                            </summary>
                            <pre className="mt-2 text-xs bg-soft-gray p-2 rounded-lg overflow-auto max-w-xs max-h-40">
                              {JSON.stringify(log.old_data, null, 2)}
                            </pre>
                          </details>
                        ) : (
                          <span className="text-dark-gray">-</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {log.new_data ? (
                          <details className="cursor-pointer">
                            <summary className="text-xs text-dark-gray hover:text-primary-black">
                              Lihat data
                            </summary>
                            <pre className="mt-2 text-xs bg-soft-gray p-2 rounded-lg overflow-auto max-w-xs max-h-40">
                              {JSON.stringify(log.new_data, null, 2)}
                            </pre>
                          </details>
                        ) : (
                          <span className="text-dark-gray">-</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-dark-gray text-sm whitespace-nowrap">
                        {formatTanggalWaktu(log.created_at as string)}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="px-4 py-16 text-center text-dark-gray">
                    Belum ada log aktivitas.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
