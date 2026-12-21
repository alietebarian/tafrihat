import { useQuery } from "@tanstack/react-query"
import agent from "../../api/axios"
import type { Complex } from "../../types/types"


export const useComplex = (complexId?: string) => {
    const { data: complexes, isLoading: loadingComplexes, isError: errorLoadingComplexes } = useQuery<Complex[]>({
        queryKey: ["complex"],
        queryFn: async () => {
            const response = await agent.get("/complex")
            return response.data
        }
    })

    const {
      data: complex,
      isLoading: loadingComplex,
      isError: errorLoadingComplex,
    } = useQuery<Complex>({
      queryKey: ["complex", complexId],
      queryFn: async () => {
        const response = await agent.get(`/complex/${complexId}`);
        return response.data;
      },
      enabled: !!complexId,
    });

    return {
      complexes,
      loadingComplexes,
      errorLoadingComplexes,
      complex,
      loadingComplex,
      errorLoadingComplex
    };
}