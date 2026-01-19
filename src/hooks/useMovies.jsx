import { useQuery, useMutation,useQueryClient } from "@tanstack/react-query";
import api from "../services/api";

export const useMovies = () => {
    return useQuery({ 
        queryKey: ["movies"],
        queryFn: async () => {
            const res = await api.get("/movies");
            return res.data.data;
        },
    });
};

export const useMovie = (id) => {
    return useQuery({
        queryKey: ["movie", id],
        queryFn: async () => {
            const res = await api.get(`/movies/${id}`);
            return res.data.data
        },
    });
};

export const useToggleFavourite = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, isFavorite }) => 
            api.put(`/movies/${id}/favorite`, { isFavorite }),
        onSuccess: (_res, variables) => {
            queryClient.setQueryData(["movies"], (oldMovies) => {
                if (!oldMovies) return oldMovies;

                return oldMovies.map((movie) => movie.id === variables.id ? { ...movie, isFavorite : variables.isFavorite } : movie
            );
        });

        queryClient.setQueryData(["movie", variables.id], (oldMovie) => {
            if (!oldMovie) return oldMovie;
            return {...oldMovie, isFavorite : variables.isFavorite };
        });
    },
});
};