import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { formatNaira } from '../../utils/format';
import { QuantitySelector } from '../common/QuantitySelector';
import { SafeImage } from '../common/SafeImage';

export function CartDrawer() {
  const {
    items,
    subtotal,
    totalItems,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const { showToast } = useUI();
  const [checkedOutOrder, setCheckedOutOrder] = useState<string | null>(null);

  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
      setCheckedOutOrder(null);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen]);

  const handleCheckout = () => {
    const orderNum = String(Math.floor(10000000 + Math.random() * 89999999));
    try {
      const key = 'solara_orders_v1';
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      const newOrder = {
        id: `ord-${Date.now()}`,
        orderNumber: orderNum,
        shippedDate: new Date().toLocaleDateString('en-GB'),
        total: subtotal,
        status: 'Processing',
        items: items.map((item) => ({
          productId: item.productId,
          name: item.name,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
        })),
      };
      localStorage.setItem(key, JSON.stringify([newOrder, ...existing]));
    } catch {
      // Ignore storage error
    }
    setCheckedOutOrder(orderNum);
    clearCart();
    showToast(`Order #${orderNum} confirmed!`, 'success');
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-[85]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-0 bottom-0 right-0 w-full max-w-[420px] bg-white flex flex-col shadow-2xl"
            aria-label="Shopping bag"
          >
            <div className="flex items-center justify-between px-6 h-16 border-b border-[#E5E5E5]">
              <h2 className="font-serif text-xl font-normal text-[#111111]">
                Shopping Bag <span className="text-sm text-[#777777] font-sans tabular-nums">({totalItems})</span>
              </h2>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close shopping bag"
                className="w-9 h-9 flex items-center justify-center hover:bg-[#F5F5F5] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkedOutOrder ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-4" strokeWidth={1.5} />
                  <h3 className="font-serif text-2xl font-normal text-[#111111]">
                    Order Confirmed
                  </h3>
                  <p className="mt-2 text-sm text-[#666666] max-w-[260px]">
                    Thank you for choosing Solara. Your order{' '}
                    <strong className="text-[#111111] tabular-nums">#{checkedOutOrder}</strong>{' '}
                    is now being prepared at our Lekki atelier.
                  </p>
                  <div className="mt-6 flex flex-col gap-2.5 w-full max-w-[240px]">
                    <Link
                      to="/account"
                      onClick={closeDrawer}
                      className="h-11 bg-[#111111] text-white text-xs font-semibold tracking-[0.08em] uppercase flex items-center justify-center hover:bg-[#2a2a2a] transition-colors"
                    >
                      View Order History
                    </Link>
                    <Link
                      to="/products"
                      onClick={closeDrawer}
                      className="h-11 border border-[#111111] text-[#111111] text-xs font-semibold tracking-[0.08em] uppercase flex items-center justify-center hover:bg-[#F7F7F7] transition-colors"
                    >
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-12 h-12 text-[#CCCCCC] mb-4" strokeWidth={1.2} />
                  <h3 className="font-serif text-xl font-normal text-[#111111]">
                    Your bag is empty
                  </h3>
                  <p className="mt-2 text-sm text-[#777777] max-w-[240px]">
                    Explore timeless rings, necklaces, bracelets, and heirloom gifts.
                  </p>
                  <Link
                    to="/products"
                    onClick={closeDrawer}
                    className="mt-6 px-7 h-11 bg-[#111111] text-white text-xs font-semibold tracking-[0.08em] uppercase inline-flex items-center justify-center hover:bg-[#2a2a2a] transition-colors"
                  >
                    Shop Collection
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#EFEFEF]">
                  {items.map((item) => (
                    <li
                      key={`${item.productId}-${item.selectedVariant || 'default'}`}
                      className="py-4 flex gap-4"
                    >
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={closeDrawer}
                        className="w-20 h-24 bg-[#F5F5F5] shrink-0 overflow-hidden"
                      >
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.slug}`}
                              onClick={closeDrawer}
                              className="text-sm font-medium text-[#111111] hover:underline leading-snug"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productId, item.selectedVariant)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#999999] hover:text-red-600 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          {item.selectedVariant && (
                            <p className="text-xs text-[#777777] mt-0.5">{item.selectedVariant}</p>
                          )}
                          <p className="text-sm font-medium text-[#111111] mt-1 tabular-nums">
                            {formatNaira(item.price)}
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <QuantitySelector
                            compact
                            value={item.quantity}
                            onChange={(q) => updateQuantity(item.productId, q, item.selectedVariant)}
                          />
                          <span className="text-xs font-semibold text-[#111111] tabular-nums">
                            {formatNaira(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && !checkedOutOrder && (
              <div className="px-6 py-5 border-t border-[#E5E5E5] bg-[#FAFAFA] space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#666666]">Subtotal</span>
                  <span className="text-lg font-semibold text-[#111111] tabular-nums">
                    {formatNaira(subtotal)}
                  </span>
                </div>
                <p className="text-xs text-[#777777]">
                  Complimentary insured delivery within Lagos on orders above ₦150,000.
                </p>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full h-12 bg-[#0A0A0A] text-white text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#2a2a2a] transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="w-full text-center text-xs text-[#555555] underline underline-offset-4 hover:text-[#111111] cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}