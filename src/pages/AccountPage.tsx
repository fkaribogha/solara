import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Lock,
  Home,
  LogOut,
  ChevronRight,
  User as UserIcon,
  CheckCircle2,
} from 'lucide-react';
import { formatNaira } from '../utils/format';
import type { OrderRecord } from '../types';
import { useUI } from '../context/UIContext';
import { SafeImage } from '../components/common/SafeImage';

type AccountTab = 'orders' | 'password' | 'address' | 'profile';

const DEFAULT_ORDERS: OrderRecord[] = [
  {
    id: 'ord-1',
    orderNumber: '15647839',
    shippedDate: '10/5/2026',
    total: 300000,
    status: 'Delivered',
    items: [
      {
        productId: 'prod-16',
        name: 'Vermeil Depth of You',
        image: '/assets/solara/prod_r3_c4.jpg',
        price: 20000,
        quantity: 1,
      },
      {
        productId: 'prod-13',
        name: 'Noble Piece Gold',
        image: '/assets/solara/prod_r3_c1.jpg',
        price: 45000,
        quantity: 1,
      },
      {
        productId: 'prod-11',
        name: 'Silver Sonet',
        image: '/assets/solara/prod_r2_c3.jpg',
        price: 66000,
        quantity: 1,
      },
    ],
  },
  {
    id: 'ord-2',
    orderNumber: '67647806',
    shippedDate: '10/5/2026',
    total: 30000,
    status: 'Out For Delivery',
    items: [
      {
        productId: 'prod-12',
        name: '18K Gold Comos set',
        image: '/assets/solara/prod_r2_c4.jpg',
        price: 30000,
        quantity: 1,
      },
    ],
  },
  {
    id: 'ord-3',
    orderNumber: '28655844',
    shippedDate: '10/5/2026',
    total: 200000,
    status: 'Processing',
    items: [
      {
        productId: 'prod-9',
        name: 'Castle Gold',
        image: '/assets/solara/prod_r2_c1.jpg',
        price: 50000,
        quantity: 2,
      },
      {
        productId: 'prod-10',
        name: 'Queen Vermeil',
        image: '/assets/solara/prod_queen_vermeil.jpg',
        price: 30000,
        quantity: 1,
      },
    ],
  },
];

const ORDERS_STORAGE_KEY = 'solara_orders_v1';

export function AccountPage() {
  const { showToast } = useUI();
  const [activeTab, setActiveTab] = useState<AccountTab>('orders');
  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as OrderRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return DEFAULT_ORDERS;
  });

  // Profile & Address forms
  const [profile, setProfile] = useState({
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+234 809 123 4567',
  });
  const [address, setAddress] = useState({
    street: '14 Admiralty Road, Lekki Phase 1',
    city: 'Lagos',
    state: 'Lagos State',
    postalCode: '105102',
    country: 'Nigeria',
  });
  const [passwords, setPasswords] = useState({
    current: '',
    next: '',
    confirm: '',
  });
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  const cancelOrder = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: 'Cancelled' } : o))
    );
    showToast('Order has been cancelled.', 'info');
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwords.current || passwords.next.length < 6) {
      showToast('New password must be at least 6 characters.', 'info');
      return;
    }
    if (passwords.next !== passwords.confirm) {
      showToast('New passwords do not match.', 'info');
      return;
    }
    setPasswords({ current: '', next: '', confirm: '' });
    setSavedNotice('Password updated successfully.');
    showToast('Password updated successfully.', 'success');
    window.setTimeout(() => setSavedNotice(null), 3500);
  };

  const handleAddressSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice('Delivery address saved.');
    showToast('Delivery address updated.', 'success');
    window.setTimeout(() => setSavedNotice(null), 3500);
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice('Profile details updated.');
    showToast('Profile details saved.', 'success');
    window.setTimeout(() => setSavedNotice(null), 3500);
  };

  const statusColor = (status: OrderRecord['status']) => {
    switch (status) {
      case 'Delivered':
        return 'text-emerald-700';
      case 'Out For Delivery':
        return 'text-blue-700';
      case 'Cancelled':
        return 'text-red-600';
      default:
        return 'text-[#888888]';
    }
  };

  return (
    <div className="pt-16 md:pt-[76px] min-h-[82vh] bg-[#FFF5FA]">
      <div className="max-w-[1366px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
        <h1 className="font-serif text-[32px] sm:text-[38px] font-normal text-[#111111] mb-8">
          My Account
        </h1>

        {/* Matching account-page_e40e1220.png layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 items-start">
          {/* Left White Navigation Card */}
          <aside className="bg-white p-6 flex flex-col justify-between min-h-[340px]">
            <div>
              <p className="text-[16px] font-medium text-[#111111] mb-6">
                Welcome, {profile.fullName}
              </p>

              <nav className="space-y-1.5" aria-label="Account sections">
                {[
                  { key: 'orders' as const, label: 'Orders', icon: Box },
                  { key: 'profile' as const, label: 'Personal Details', icon: UserIcon },
                  { key: 'password' as const, label: 'Change Password', icon: Lock },
                  { key: 'address' as const, label: 'Address', icon: Home },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.key);
                        setSavedNotice(null);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-3.5 text-[14px] transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#DEDEDE] text-[#111111] font-medium'
                          : 'bg-transparent text-[#222222] hover:bg-[#F5F5F5]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-3">
                        <Icon className="w-[18px] h-[18px]" strokeWidth={1.7} />
                        <span>{item.label}</span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#444444]" />
                    </button>
                  );
                })}
              </nav>
            </div>

            <button
              type="button"
              onClick={() => showToast('Signed out of demo session.', 'info')}
              className="mt-10 pt-5 border-t border-[#F0F0F0] flex items-center gap-3 text-[14px] text-[#222222] hover:text-red-600 transition-colors cursor-pointer"
            >
              <LogOut className="w-[18px] h-[18px]" strokeWidth={1.7} />
              <span>Sign out</span>
            </button>
          </aside>

          {/* Right White Main Content Panel */}
          <div className="bg-white p-6 sm:p-9 min-h-[460px]">
            {savedNotice && (
              <div className="mb-6 flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{savedNotice}</span>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h2 className="font-sans text-[20px] font-medium text-[#111111] mb-6">
                  Orders
                </h2>

                {orders.length === 0 ? (
                  <div className="py-16 text-center border border-[#E5E5E5]">
                    <p className="text-sm text-[#666666]">You have no orders yet.</p>
                    <Link
                      to="/products"
                      className="mt-5 inline-flex items-center justify-center px-6 h-10 bg-[#111111] text-white text-xs font-semibold uppercase tracking-wider"
                    >
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {orders.map((order) => (
                      <article
                        key={order.id}
                        className="border border-[#CFCFCF] p-5 sm:p-6"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                          <div className="flex flex-wrap items-center gap-3.5">
                            {order.items.map((item, idx) => (
                              <div
                                key={`${order.id}-${idx}`}
                                className="w-[82px] h-[82px] sm:w-[96px] sm:h-[96px] bg-[#F5F5F5] overflow-hidden border border-[#EFEFEF]"
                              >
                                <SafeImage
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-4 text-[14px]">
                            <div>
                              <p className="font-semibold text-[#111111]">Order Number</p>
                              <p className="mt-1 text-[#333333] tabular-nums">
                                {order.orderNumber}
                              </p>
                            </div>
                            <div>
                              <p className="font-semibold text-[#111111]">Shipped Date</p>
                              <p className="mt-1 text-[#333333] tabular-nums">
                                {order.shippedDate}
                              </p>
                            </div>
                            <div>
                              <p className="font-semibold text-[#111111]">Total</p>
                              <p className="mt-1 text-[#333333] tabular-nums">
                                {formatNaira(order.total)}
                              </p>
                            </div>
                            <div>
                              <p className="font-semibold text-[#111111]">Status</p>
                              <p className={`mt-1 font-medium ${statusColor(order.status)}`}>
                                {order.status}
                              </p>
                            </div>
                          </div>

                          {order.status === 'Processing' && (
                            <button
                              type="button"
                              onClick={() => cancelOrder(order.id)}
                              className="text-[13px] font-medium text-[#E53935] hover:underline self-start sm:self-end cursor-pointer"
                            >
                              Cancel Order
                            </button>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="max-w-lg">
                <h2 className="font-sans text-[20px] font-medium text-[#111111] mb-6">
                  Personal Details
                </h2>
                <form onSubmit={handleProfileSave} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profile.fullName}
                      onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                      className="w-full h-11 px-4 border border-[#CFCFCF] text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full h-11 px-4 border border-[#CFCFCF] text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full h-11 px-4 border border-[#CFCFCF] text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-8 h-12 bg-[#0A0A0A] text-white text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#2a2a2a] transition-colors cursor-pointer"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'password' && (
              <div className="max-w-lg">
                <h2 className="font-sans text-[20px] font-medium text-[#111111] mb-6">
                  Change Password
                </h2>
                <form onSubmit={handlePasswordSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      value={passwords.current}
                      onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                      className="w-full h-11 px-4 border border-[#CFCFCF] text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      value={passwords.next}
                      onChange={(e) => setPasswords({ ...passwords, next: e.target.value })}
                      className="w-full h-11 px-4 border border-[#CFCFCF] text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      value={passwords.confirm}
                      onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                      className="w-full h-11 px-4 border border-[#CFCFCF] text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-8 h-12 bg-[#0A0A0A] text-white text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#2a2a2a] transition-colors cursor-pointer"
                  >
                    Update Password
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'address' && (
              <div className="max-w-lg">
                <h2 className="font-sans text-[20px] font-medium text-[#111111] mb-6">
                  Saved Address
                </h2>
                <form onSubmit={handleAddressSave} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2">
                      Street Address
                    </label>
                    <input
                      type="text"
                      value={address.street}
                      onChange={(e) => setAddress({ ...address, street: e.target.value })}
                      className="w-full h-11 px-4 border border-[#CFCFCF] text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2">
                        City
                      </label>
                      <input
                        type="text"
                        value={address.city}
                        onChange={(e) => setAddress({ ...address, city: e.target.value })}
                        className="w-full h-11 px-4 border border-[#CFCFCF] text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2">
                        State
                      </label>
                      <input
                        type="text"
                        value={address.state}
                        onChange={(e) => setAddress({ ...address, state: e.target.value })}
                        className="w-full h-11 px-4 border border-[#CFCFCF] text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        value={address.postalCode}
                        onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                        className="w-full h-11 px-4 border border-[#CFCFCF] text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#555555] mb-2">
                        Country
                      </label>
                      <input
                        type="text"
                        value={address.country}
                        onChange={(e) => setAddress({ ...address, country: e.target.value })}
                        className="w-full h-11 px-4 border border-[#CFCFCF] text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="px-8 h-12 bg-[#0A0A0A] text-white text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#2a2a2a] transition-colors cursor-pointer"
                  >
                    Save Address
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
