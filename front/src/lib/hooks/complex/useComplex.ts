import { useQuery } from "@tanstack/react-query"
import agent from "../../api/axios"
import type { Complex } from "../../types/types"


export const useComplex = () => {
    const { data: complexes, isLoading: loadingComplexes, isError: errorLoadingComplexes } = useQuery<Complex[]>({
        queryKey: ["complex"],
        queryFn: async () => {
            const response = await agent.get("/complex")
            return response.data
        }
    })

    return {
      complexes,
      loadingComplexes,
      errorLoadingComplexes,
    };
}