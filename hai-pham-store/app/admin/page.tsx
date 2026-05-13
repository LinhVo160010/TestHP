import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabase';
import { redirect } from 'next/navigation';

const ADMIN_EMAILS = (process.env.ADMIN_EMAILS ?? '').split(',').map((e) => e.trim().toLowerCase());

type OrderRow = {
  id: string;
  status: string;
  total_cents: number;
  created_at: string;
  user_id: string;
  users: { name: string; email: string; membership_tier: string }[] | null;
  order_items: { product_name: string; quantity: number; price_cents: number }[];
};

type UserRow = {
  id: string;
  name: string;
  email: string;
  membership_tier: string;
  points: number;
  created_at: string;
};

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/auth/login');

  if (!ADMIN_EMAILS.includes(session.user.email?.toLowerCase() ?? '')) {
    redirect('/');
  }

  const supabase = getSupabaseAdmin();

  const [{ data: orders }, { data: users }, { count: totalOrders }, { data: revenueData }] =
    await Promise.all([
      supabase
        .from('orders')
        .select('id, status, total_cents, created_at, user_id, users(name, email, membership_tier), order_items(product_name, quantity, price_cents)')
        .order('created_at', { ascending: false })
        .limit(50),
      supabase
        .from('users')
        .select('id, name, email, membership_tier, points, created_at')
        .order('created_at', { ascending: false })
        .limit(50),
      supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'paid'),
      supabase.from('orders').select('total_cents').eq('status', 'paid'),
    ]);

  const totalRevenue = (revenueData ?? []).reduce((s: number, o: { total_cents: number }) => s + o.total_cents, 0);

  const statusColor = (status: string) => {
    if (status === 'paid') return 'text-green-600 bg-green-50';
    if (status === 'cancelled') return 'text-red-500 bg-red-50';
    return 'text-amber-600 bg-amber-50';
  };

  const tierColor = (tier: string) => {
    if (tier === 'gold') return 'text-yellow-600 bg-yellow-50';
    if (tier === 'silver') return 'text-slate-500 bg-slate-50';
    return 'text-amber-700 bg-amber-50';
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-gold text-xs tracking-[0.35em] uppercase mb-3">Admin</p>
        <h1 className="font-serif text-4xl text-charcoal">Dashboard</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {[
          { label: 'Total Revenue', value: `$${(totalRevenue / 100).toLocaleString('en-US', { minimumFractionDigits: 2 })}` },
          { label: 'Paid Orders', value: String(totalOrders ?? 0) },
          { label: 'Total Users', value: String(users?.length ?? 0) },
          { label: 'Pending Orders', value: String((orders ?? []).filter((o: OrderRow) => o.status === 'pending').length) },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white p-6 shadow-sm">
            <p className="text-xs tracking-[0.2em] uppercase text-charcoal/30 mb-2">{label}</p>
            <p className="font-serif text-2xl text-charcoal">{value}</p>
          </div>
        ))}
      </div>

      {/* Orders table */}
      <div className="bg-white shadow-sm mb-10">
        <div className="px-6 py-4 border-b border-charcoal/8">
          <p className="text-xs tracking-[0.2em] uppercase text-charcoal/40">Recent Orders</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-charcoal/8 text-left">
                <th className="px-6 py-3 text-xs tracking-[0.15em] uppercase text-charcoal/30 font-normal">Order</th>
                <th className="px-6 py-3 text-xs tracking-[0.15em] uppercase text-charcoal/30 font-normal">Customer</th>
                <th className="px-6 py-3 text-xs tracking-[0.15em] uppercase text-charcoal/30 font-normal">Date</th>
                <th className="px-6 py-3 text-xs tracking-[0.15em] uppercase text-charcoal/30 font-normal">Items</th>
                <th className="px-6 py-3 text-xs tracking-[0.15em] uppercase text-charcoal/30 font-normal">Total</th>
                <th className="px-6 py-3 text-xs tracking-[0.15em] uppercase text-charcoal/30 font-normal">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/5">
              {(orders as OrderRow[] ?? []).map((order) => (
                <tr key={order.id} className="hover:bg-cream/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-charcoal/40">#{order.id.slice(0, 8).toUpperCase()}</td>
                  <td className="px-6 py-4">
                    <p className="text-charcoal">{order.users?.[0]?.name ?? '—'}</p>
                    <p className="text-xs text-charcoal/30">{order.users?.[0]?.email}</p>
                  </td>
                  <td className="px-6 py-4 text-charcoal/50 text-xs">
                    {new Date(order.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="px-6 py-4 text-charcoal/50 text-xs">
                    {order.order_items?.map((i) => `${i.product_name} ×${i.quantity}`).join(', ') || '—'}
                  </td>
                  <td className="px-6 py-4 font-serif text-charcoal">${(order.total_cents / 100).toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${statusColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
              {(!orders || orders.length === 0) && (
                <tr><td colSpan={6} className="px-6 py-10 text-center text-charcoal/30 text-sm">No orders yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Users table */}
      <div className="bg-white shadow-sm">
        <div className="px-6 py-4 border-b border-charcoal/8">
          <p className="text-xs tracking-[0.2em] uppercase text-charcoal/40">Members</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-charcoal/8 text-left">
                <th className="px-6 py-3 text-xs tracking-[0.15em] uppercase text-charcoal/30 font-normal">Member</th>
                <th className="px-6 py-3 text-xs tracking-[0.15em] uppercase text-charcoal/30 font-normal">Tier</th>
                <th className="px-6 py-3 text-xs tracking-[0.15em] uppercase text-charcoal/30 font-normal">Points</th>
                <th className="px-6 py-3 text-xs tracking-[0.15em] uppercase text-charcoal/30 font-normal">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/5">
              {(users as UserRow[] ?? []).map((u) => (
                <tr key={u.id} className="hover:bg-cream/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-charcoal">{u.name}</p>
                    <p className="text-xs text-charcoal/30">{u.email}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${tierColor(u.membership_tier)}`}>
                      {u.membership_tier.charAt(0).toUpperCase() + u.membership_tier.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-charcoal/60">{u.points}</td>
                  <td className="px-6 py-4 text-charcoal/40 text-xs">
                    {new Date(u.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
