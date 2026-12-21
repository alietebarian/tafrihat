import { useQuery } from "@tanstack/react-query";
import agent from "../../api/axios";
import type { Product } from "../../types/types";


export const useProduct = (productId?: string) => {
    const { data: products, isLoading: loadingProducts, isError: errorLoadingProducts } = useQuery<Product[]>({
        queryKey: ["product"],
        queryFn: async () => {
            const response = await agent.get("/product")
            return response.data
        }
    })

    const { data: product, isLoading: loadingProduct, isError: errorLoadingProduct } = useQuery<Product>({
        queryKey: ["product", productId],
        queryFn: async () => {
            const response = await agent.get(`/product/${productId}`)
            return response.data
        },
        enabled: !!productId,
    })

    return {
      products,
      loadingProducts,
      errorLoadingProducts,
      product,
      loadingProduct,
      errorLoadingProduct,
    };
}