import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { userService } from '@/services/user.service'
import type { User, CreateUserInput } from '@/types/user.types'

const USERS_QUERY_KEY = ['users'] as const

export function useUsers() {
    return useQuery({
        queryKey: USERS_QUERY_KEY,
        queryFn: () => userService.getUsers(),
    })
}

export function useUser(id: number, enabled = true) {
    return useQuery({
        queryKey: [...USERS_QUERY_KEY, id],
        queryFn: () => userService.getUserById(id),
        enabled: enabled && id > 0,
    })
}

export function useCreateUser() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (userData: CreateUserInput) => userService.createUser(userData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY })
        },
    })
}

export function useUpdateUser() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, data }: { id: number; data: Partial<User> }) =>
            userService.updateUser(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY })
            queryClient.invalidateQueries({
                queryKey: [...USERS_QUERY_KEY, variables.id],
            })
        },
    })
}

export function useDeleteUser() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id: number) => userService.deleteUser(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY })
        },
    })
}
