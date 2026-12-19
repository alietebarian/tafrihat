import { useQuery } from "@tanstack/react-query";
import agent from "../../api/axios";
import type { Product } from "../../types/types";


export const useProduct = () => {
    const { data: products, isLoading: loadingProducts, isError: errorLoadingProducts } = useQuery<Product[]>({
        queryKey: ["product"],
        queryFn: async () => {
            const response = await agent.get("/product")
            return response.data
        }
    })

    return {
      products,
      loadingProducts,
      errorLoadingProducts,
    };
}