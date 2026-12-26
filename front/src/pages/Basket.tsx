import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useBasket } from "../lib/hooks/basket/useBasket";
import { getImageUrl } from "../lib/utils/getImageUrl";

const formatPrice = (value: number) =>
  value.toLocaleString("fa-IR", { maximumFractionDigits: 2 });

export default function Basket() {
  const {
    basket,
    loadingBasket,
    errorGettingBasket,
    updateItem,
    updatingItem,
    removeItem,
    removingItem,
    clearBasket,
    clearingBasket,
  } = useBasket();
console.log(basket);

  if (loadingBasket)
    return <p className="py-16 text-center text-slate-500">در حال بارگذاری...</p>;

  if (errorGettingBasket)
    return <p className="py-16 text-center text-red-600">خطا در دریافت سبد خرید</p>;

  if (!basket || basket.items.length === 0)
    return (
      <section className="panel flex flex-col items-center gap-4 py-16 text-center">
        <h1 className="page-title">سبد خرید</h1>
        <p className="text-slate-500">هنوز بلیطی در سبد خرید نیست.</p>
        <Link to="/products" className="btn-primary">دیدن تفریحات</Link>
      </section>
    );

  const busy = updatingItem || removingItem || clearingBasket;

  const changeQuantity = (id: string, quantity: number) =>
    updateItem(
      { id, quantity },
      { onError: () => toast.error("تغییر تعداد ناموفق بود") }
    );

  const handleRemove = (id: string) =>
    removeItem(id, {
      onSuccess: () => toast.success("بلیط از سبد حذف شد"),
      onError: () => toast.error("حذف بلیط ناموفق بود"),
    });

  const handleClear = () => {
    if (!window.confirm("همه‌ی بلیط‌ها از سبد حذف شوند؟")) return;

    clearBasket(undefined, {
      onSuccess: () => toast.success("سبد خرید خالی شد"),
      onError: () => toast.error("خالی کردن سبد ناموفق بود"),
    });
  };

  const quantityButton =
    "h-9 w-9 rounded-lg text-lg font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-40";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="page-title">سبد خرید</h1>
        <button
          onClick={handleClear}
          disabled={busy}
          className="text-sm font-medium text-red-600 hover:text-red-700 disabled:opacity-40"
        >
          خالی کردن سبد
        </button>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
        <ul className="panel divide-y divide-slate-100">
          {basket.items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-4 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-4">
                <Link to={`/products/${item.productId}`} className="shrink-0">
                  <img
                    src={getImageUrl(item.image)}
                    alt={item.productName}
                    loading="lazy"
                    className="h-20 w-24 rounded-xl bg-slate-100 object-cover"
                  />
                </Link>

                <div className="flex min-w-0 flex-col gap-1">
                  <Link
                    to={`/products/${item.productId}`}
                    className="line-clamp-2 font-bold text-slate-800 hover:text-brand-600"
                  >
                    {item.productName}
                  </Link>
                  <span className="text-sm text-slate-500">
                    قیمت هر بلیط: {formatPrice(item.price)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-1 rounded-xl border border-slate-200 p-1">
                  <button
                    className={quantityButton}
                    aria-label="افزایش تعداد"
                    disabled={busy}
                    onClick={() => changeQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                  <span className="w-8 text-center font-bold">
                    {formatPrice(item.quantity)}
                  </span>
                  <button
                    className={quantityButton}
                    aria-label="کاهش تعداد"
                    disabled={busy || item.quantity <= 1}
                    onClick={() => changeQuantity(item.id, item.quantity - 1)}
                  >
                    −
                  </button>
                </div>

                <span className="min-w-24 text-left font-black text-brand-700">
                  {formatPrice(item.total)}
                </span>

                <button
                  className="text-sm text-slate-400 hover:text-red-600 disabled:opacity-40"
                  disabled={busy}
                  onClick={() => handleRemove(item.id)}
                >
                  حذف
                </button>
              </div>
            </li>
          ))}
        </ul>

        <aside className="panel flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-slate-500">مبلغ کل</span>
            <span className="text-2xl font-black text-brand-700">
              {formatPrice(basket.totalPrice)}
            </span>
          </div>
          <Link to="/products" className="btn-primary text-center">
            افزودن تفریح دیگر
          </Link>
        </aside>
      </div>
    </div>
  );
}
