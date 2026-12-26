import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import agent from "../../api/axios";
import type { AddBasketItemRequest, Basket, UpdateBasketItemRequest } from "../../types/types";

export const useBasket = () => {
    const queryClient = useQueryClient()

  const {
    data: basket,
    isLoading: loadingBasket,
    isError: errorGettingBasket,
  } = useQuery<Basket>({
    queryKey: ["basket"],
    queryFn: async () => {
      const res = await agent.get<Basket>("/Basket");
      return res.data;
    },
  });

  const {mutate: addItem, isPending: addingItem} = useMutation({
    mutationFn: async (item: AddBasketItemRequest) => {
        await agent.post("/Basket", item)
    },
    onSuccess: () => queryClient.invalidateQueries({queryKey: ["basket"]})
  })

  const { mutate: clearBasket, isPending: clearingBasket } = useMutation({
    mutationFn: async () => {
      await agent.delete("/Basket");
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["basket"] }),
  });
  
  const { mutate: removeItem, isPending: removingItem } = useMutation({
    mutationFn: async (itemId: string) => {
      await agent.delete(`/Basket/${itemId}`);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["basket"] }),
  });
  
  const { mutate: updateItem, isPending: updatingItem } = useMutation({
    mutationFn: async ({ id, quantity }: UpdateBasketItemRequest) => {
      await agent.put(`/Basket/${id}`, { quantity });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["basket"] }),
  });


  return {
    basket,
    loadingBasket,
    errorGettingBasket,
    addItem,
    addingItem,
    clearBasket,
    clearingBasket,
    updateItem,
    updatingItem,
    removeItem,
    removingItem,
  };
};
