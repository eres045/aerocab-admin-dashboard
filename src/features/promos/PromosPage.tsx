import { Plus, Tag } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { useToast } from '../../context/ToastContext';
import { adminApi } from '../../services/adminApi';
import { PromoCode } from '../../types/promo';
import { CreatePromoModal } from './CreatePromoModal';
import { PromoCard } from './PromoCard';

export function PromosPage() {
  const { showToast } = useToast();
  const [promos, setPromos] = useState<PromoCode[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  const load = useCallback(() => {
    adminApi
      .getPromos()
      .then((res) => setPromos(res.promos))
      .catch(() => {});
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const togglePromo = async (id: string) => {
    try {
      const res = await adminApi.togglePromo(id);
      setPromos((prev) => prev.map((p) => (p.id === id ? res.promo : p)));
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to toggle promo', 'error');
    }
  };

  const handleCreate = async (promo: PromoCode) => {
    try {
      const res = await adminApi.createPromo({
        code: promo.code,
        discountType: promo.discountType,
        value: promo.value,
        maxCap: promo.maxCap,
        expiresAt: promo.expiresAt,
      });
      setPromos((prev) => [res.promo, ...prev]);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save promo', 'error');
    }
  };

  return (
    <div>
      <PageHeader
        title="Promos & Coupons"
        subtitle="Create and manage discount codes live via the backend API."
        action={
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5b45f8] to-[#7c5cff] px-4 py-2.5 text-xs font-semibold text-white shadow-glow-purple"
          >
            <Plus className="h-4 w-4" />
            New Promo
          </button>
        }
      />

      {promos.length === 0 ? (
        <div className="glass-card flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
            <Tag className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-white">No promo codes yet</p>
          <p className="mt-1 text-xs text-slate-400">
            Click &quot;New Promo&quot; to create your first ride discount coupon.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {promos.map((promo) => (
            <PromoCard key={promo.id} promo={promo} onToggle={togglePromo} />
          ))}
        </div>
      )}

      <CreatePromoModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={handleCreate}
      />
    </div>
  );
}
