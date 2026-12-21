
import { useNavigate, useParams } from "react-router-dom";
import { useProduct } from "../lib/hooks/product/useProduct";
import ProductCard from "../app/components/Product/ProductCard";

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

    const { products } = useProduct();

    if (loadingProduct)
        return (
            <p className="py-16 text-center text-gray-500">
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
            <p className="py-16 text-center text-gray-500">
                محصول پیدا نشد
            </p>
        );

    const {
        title,
        description,
        image,
        price,
        hasDiscount,
        discountPrice,
    } = product;

    const discount =
        hasDiscount && discountPrice != null
            ? Math.min(Math.max(discountPrice, 0), 100)
            : 0;

    const finalPrice = price - price * (discount / 100);

    // دریافت حداکثر سه محصول مرتبط
    const relatedProducts =
        products?.filter((p) => p.id !== product.id).slice(0, 3) ?? [];

    return (
        <div className="py-6">

            <button
                onClick={() => navigate(-1)}
                className="mb-4 cursor-pointer text-sm text-gray-500 hover:text-green-600"
            >
                بازگشت
            </button>

            {/* اطلاعات محصول */}
            <div className="grid gap-8 md:grid-cols-2">

                <img
                    src={image}
                    alt={title}
                    className="aspect-square w-full rounded-2xl bg-gray-100 object-cover"
                />

                <div className="flex flex-col gap-4">

                    <h1 className="text-2xl font-extrabold text-gray-800">
                        {title}
                    </h1>

                    <p className="text-gray-600">
                        {description || "توضیحاتی برای این محصول موجود نیست."}
                    </p>

                    {discount > 0 && (
                        <div className="flex items-center gap-3">
                            <span className="text-gray-400 line-through">
                                {formatPrice(price)}
                            </span>

                            <span className="rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
                                {formatPrice(discount)}٪ تخفیف
                            </span>
                        </div>
                    )}

                    <span className="text-2xl font-extrabold text-green-600">
                        {formatPrice(finalPrice)}
                    </span>

                    <button
                        className="cursor-pointer rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700"
                    >
                        خرید بلیط
                    </button>

                </div>
            </div>

            {/* محصولات مرتبط */}
            <section className="mt-12">

                <h2 className="mb-6 text-xl font-bold text-gray-800">
                    تفریحات مرتبط
                </h2>

                {relatedProducts.length === 0 ? (
                    <p className="py-8 text-center text-gray-500">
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
