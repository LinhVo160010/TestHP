import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabase';
import { redirect } from 'next/navigation';
import Link from 'next/link';

const TIER_CONFIG = {
  bronze: {
    label: 'Bronze',
    color: 'text-amber-700',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    next: 'silver',
    nextPoints: 500,
    perks: ['Early access to new arrivals', 'Birthday discount 10%', 'Free standard shipping on orders over $200'],
  },
  silver: {
    label: 'Silver',
    color: 'text-slate-500',
    bg: 'bg-slate-50',
    border: 'border-slate-200',
    next: 'gold',
    nextPoints: 1500,
    perks: ['All Bronze perks', '15% discount on all orders', 'Free shipping on all orders', 'Priority customer support'],
  },
  gold: {
    label: 'Gold',
    color: 'text-gold',
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    next: null,
    nextPoints: null,
    perks: ['All Silver perks', '20% discount on all orders', 'Exclusive members-only collections', 'Dedicated style consultant', 'Free express shipping'],
  },
} as const;

type OrderItem = {
  product_name: string;
  quantity: number;
  price_cents: number;
};

type Order = {
  id: string;
  status: string;
  total_cents: number;
  created_at: string;
  order_items: OrderItem[];
};

export default async function AccountPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/auth/login');

  const supabase = getSupabaseAdmin();

  const [{ data: user }, { data: orders }] = await Promise.all([
    supabase
      .from('users')
      .select('name, email, membership_tier, points, created_at')
      .eq('id', session.user.id)
      .single(),
    supabase
      .from('orders')
      .select('id, status, total_cents, created_at, order_items(product_name, quantity, price_cents)')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false })
      .limit(10),
  ]);

  const tier = ((user?.membership_tier as string) ?? 'bronze') as keyof typeof TIER_CONFIG;
  const config = TIER_CONFIG[tier];
  const points = user?.points ?? 0;
  const progress = config.nextPoints ? Math.min((points / config.nextPoints) * 100, 100) : 100;
  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
    : '';

  const statusColor = (status: string) => {
    if (status === 'paid') return 'text-green-600 bg-green-50';
    if (status === 'cancelled') return 'text-red-500 bg-red-50';
    return 'text-amber-600 bg-amber-50';
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <p className="text-gold text-xs tracking-[0.35em] uppercase mb-3">My Account</p>
        <h1 className="font-serif text-4xl text-charcoal">
          Welcome, {user?.name?.split(' ')[0] ?? session.user?.name?.split(' ')[0]}
        </h1>
        <p className="text-charcoal/40 text-sm mt-2">Member since {memberSince}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Profile + Tier */}
        <div className="lg:col-span-1 space-y-6">
          {/* Profile card */}
          <div className="bg-white p-6 shadow-sm">
            <p className="text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-4">Profile</p>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-full bg-gold text-charcoal flex items-center justify-center font-semibold text-lg">
                {user?.name?.[0]?.toUpperCase() ?? '?'}
              </div>
              <div>
                <p className="font-serif text-charcoal">{user?.name}</p>
                <p className="text-charcoal/40 text-xs mt-0.5">{user?.email}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Link
                href="/wishlist"
                className="flex-1 text-center text-xs tracking-[0.15em] uppercase border border-charcoal/15 py-2 text-charcoal/60 hover:border-gold hover:text-gold transition-colors"
              >
                Wishlist
              </Link>
            </div>
          </div>

          {/* Membership card */}
          <div className={`p-6 border ${config.border} ${config.bg}`}>
            <p className="text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-2">Membership</p>
            <p className={`font-serif text-2xl ${config.color} mb-1`}>
              {config.label} Member
            </p>
            <p className="text-charcoal/50 text-sm mb-5">{points} points earned</p>

            {config.nextPoints && (
              <>
                <div className="w-full h-1 bg-charcoal/10 rounded-full mb-2">
                  <div
                    className="h-1 bg-gold rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-charcoal/40">
                  {config.nextPoints - points} points to {config.next} membership
                </p>
              </>
            )}
            {!config.nextPoints && (
              <p className="text-xs text-gold tracking-wide">You have reached the highest tier.</p>
            )}
          </div>

          {/* Tier overview */}
          <div className="bg-white p-6 shadow-sm">
            <p className="text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-5">Membership Tiers</p>
            <div className="space-y-3">
              {(['bronze', 'silver', 'gold'] as const).map((t) => {
                const tc = TIER_CONFIG[t];
                const isActive = t === tier;
                return (
                  <div
                    key={t}
                    className={`p-3 border flex items-center justify-between ${isActive ? `${tc.border} ${tc.bg}` : 'border-charcoal/8'}`}
                  >
                    <div>
                      <p className={`text-sm font-serif ${isActive ? tc.color : 'text-charcoal/30'}`}>{tc.label}</p>
                      <p className="text-xs text-charcoal/30">
                        {t === 'bronze' ? '0' : t === 'silver' ? '500' : '1,500'}+ pts
                      </p>
                    </div>
                    {isActive && (
                      <span className="text-xs tracking-widest uppercase text-gold">Current</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Perks + Orders */}
        <div className="lg:col-span-2 space-y-6">
          {/* Current perks */}
          <div className="bg-white p-6 shadow-sm">
            <p className="text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-5">
              Your {config.label} Perks
            </p>
            <ul className="space-y-3">
              {config.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-3 text-sm text-charcoal/70">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          {/* Order history */}
          <div className="bg-white p-6 shadow-sm">
            <p className="text-xs tracking-[0.2em] uppercase text-charcoal/40 mb-5">Order History</p>
            {!orders || orders.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-charcoal/30 text-sm mb-4">You have no orders yet.</p>
                <Link
                  href="/products"
                  className="text-xs tracking-[0.2em] uppercase text-gold border-b border-gold pb-0.5"
                >
                  Browse Collection
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {(orders as Order[]).map((order) => (
                  <div key={order.id} className="border border-charcoal/8 p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-xs text-charcoal/30 font-mono">#{order.id.slice(0, 8).toUpperCase()}</p>
                        <p className="text-xs text-charcoal/40 mt-0.5">
                          {new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor(order.status)}`}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                        <p className="font-serif text-charcoal">${(order.total_cents / 100).toFixed(2)}</p>
                      </div>
                    </div>
                    {order.order_items?.length > 0 && (
                      <ul className="space-y-1 border-t border-charcoal/5 pt-3">
                        {order.order_items.map((item, i) => (
                          <li key={i} className="flex justify-between text-xs text-charcoal/50">
                            <span>{item.product_name} × {item.quantity}</span>
                            <span>${((item.price_cents * item.quantity) / 100).toFixed(2)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
