import type { Metadata } from "next";
import { PageHeader } from "@/components/admin-chrome";
import { permissions, roles, staff } from "@/lib/data";

export const metadata: Metadata = { title: "Users & roles" };

export default function UsersPage() {
  return (
    <>
      <PageHeader title="Users & roles" sub="Role-based access control, scoped by branch. Least privilege by default.">
        <button className="btn-secondary">SCIM / SSO settings</button>
        <button className="btn-primary">Invite user</button>
      </PageHeader>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[760px]">
          <thead className="bg-slate-50"><tr><th className="th">User</th><th className="th">Role</th><th className="th">Branch</th><th className="th">MFA</th><th className="th">Last active</th><th className="th">Status</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {staff.map((u) => (
              <tr key={u.name}>
                <td className="td"><p className="font-medium text-slate-900">{u.name}</p><p className="text-xs text-slate-500">{u.email}</p></td>
                <td className="td">{u.role}</td>
                <td className="td">{u.branch}</td>
                <td className="td"><span className={`chip ${u.mfa === "Not enrolled" ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}>{u.mfa}</span></td>
                <td className="td">{u.lastActive}</td>
                <td className="td"><span className={`chip ${u.status === "Active" ? "bg-slate-100 text-slate-700" : "bg-rose-600 text-white"}`}>{u.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mb-3 mt-8 text-lg font-semibold">Permission matrix</h2>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[1000px] text-xs">
          <thead className="bg-slate-50"><tr><th className="th">Module</th>{roles.map((r) => <th key={r} className="th">{r}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {permissions.map((p) => (
              <tr key={p.module}>
                <td className="td font-medium text-slate-900">{p.module}</td>
                {roles.map((r) => (
                  <td key={r} className={`td text-xs ${p.actions[r] === "—" ? "text-slate-300" : ""}`}>{p.actions[r]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-500">C/R/U/D = create/read/update/delete · * = own branch only · (own) = records assigned to the user. Role changes require a second admin (four-eyes) and are audit-logged.</p>
    </>
  );
}
