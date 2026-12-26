
import { useNavigate, useParams } from "react-router-dom";
import { useProduct } from "../lib/hooks/product/useProduct";
import ProductCard from "../app/components/Product/ProductCard";
import { useBasket } from "../lib/hooks/basket/useBasket";
import { toast } from "sonner";
import { useState } from "react";
import { getImageUrl } from "../lib/utils/getImageUrl";

const formatPrice = (value: number) =>
    value.toLocaleString("fa-IR", { maximumFractionDigits: 2 });

export default function ProductDetails() {
    const { productId } = useParams();
    const navigate = useNavigate();

    const {
        product,
        loadingProduct,
        errorLoadingProduct,
    } = useProduct(productId);

    const { addItem, addingItem } = useBasket()

    const { products } = useProduct();

    const [ selectedImage, setSelectedImage ] = useState<string | null>(null)

    if (loadingProduct)
        return (
            <p className="py-16 text-center text-slate-500">
                در حال بارگذاری...
            </p>
        );

    if (errorLoadingProduct)
        return (
            <p className="py-16 text-center text-red-600">
                خطا در دریافت محصول
            </p>
        );

    if (!product)
        return (
            <p className="py-16 text-center text-slate-500">
                محصول پیدا نشد
            </p>
        );

    const {
        id,
        title,
        description,
        image,
        imageList,
        price,
        hasDiscount,
        discountPrice,
    } = product;

    const allImages = [image, ...(imageList ?? [])];
    const activeImage =
        selectedImage && allImages.includes(selectedImage) ? selectedImage : image;
    

    const discount =
        hasDiscount && discountPrice != null
            ? Math.min(Math.max(discountPrice, 0), 100)
            : 0;

    const finalPrice = price - price * (discount / 100);

    // دریافت حداکثر سه محصول مرتبط
    const relatedProducts =
        products?.filter((p) => p.id !== product.id).slice(0, 3) ?? [];

    return (
        <div className="flex flex-col">

            <button
                onClick={() => navigate(-1)}
                className="mb-4 self-start text-sm font-medium text-slate-500 hover:text-brand-600"
            >
                بازگشت
            </button>

            {/* اطلاعات محصول */}
            <div className="panel grid gap-8 md:grid-cols-2">

                <div className="flex flex-col gap-3">
                    {/* عکس بزرگ */}
                    <img
                        src={getImageUrl(activeImage)}
                        alt={title}
                        className="aspect-[4/3] w-full rounded-2xl bg-slate-100 object-cover"
                    />

                    {/* عکس‌های کوچک */}
                    {allImages.length > 1 && (
                        <div className="flex gap-2 overflow-x-auto">
                            {allImages.map((path) => (
                                <img
                                    key={path}
                                    src={getImageUrl(path)}
                                    alt={title}
                                    onClick={() => setSelectedImage(path)}
                                    className="h-16 w-20 cursor-pointer rounded-lg object-cover"
                                />
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-4">

                    <h1 className="page-title">
                        {title}
                    </h1>

                    <p className="leading-8 text-slate-600">
                        {description || "توضیحاتی برای این محصول موجود نیست."}
                    </p>

                    {discount > 0 && (
                        <div className="flex items-center gap-3">
                            <span className="text-slate-400 line-through">
                                {formatPrice(price)}
                            </span>

                            <span className="rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
                                {formatPrice(discount)}٪ تخفیف
                            </span>
                        </div>
                    )}

                    <span className="text-3xl font-black text-brand-700">
                        {formatPrice(finalPrice)}
                    </span>

                    <button
                        className="btn-primary mt-auto h-12"
                        disabled= {addingItem}
                        onClick={() => addItem({productId: id, quantity: 1},
                            {
                                onSuccess: () => toast.success("به سبد خرید اضافه شد"),
                                onError: () => toast.error("افزودن به سبد ناموفق بود"),
                            }
                        )}
                    >
                        {addingItem ? "در حال افزودن..." : "خرید بلیط"}
                    </button>

                </div>
            </div>

            {/* محصولات مرتبط */}
            <section className="mt-12">

                <h2 className="mb-6 text-xl font-bold text-slate-800">
                    تفریحات مرتبط
                </h2>

                {relatedProducts.length === 0 ? (
                    <p className="py-8 text-center text-slate-500">
                        محصول مرتبطی برای نمایش وجود ندارد.
                    </p>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                        {relatedProducts.map((relatedProduct) => (
                            <ProductCard
                                key={relatedProduct.id}
                                {...relatedProduct}
                                selectedProduct={() =>
                                    navigate(`/products/${relatedProduct.id}`)
                                }
                            />
                        ))}
                    </div>
                )}

            </section>

        </div>
    );
}
