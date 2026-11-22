import { api } from "@/services/api";

import type { ProfileResponse, TransactionHistoryResponse } from "./profile.types";


export async function getUserProfile() {
    const response = await api.get<ProfileResponse>(
        "/profile/user"
    );

    return response.data;
}



export async function getTransactionHistory() {
    const response = await api.get<TransactionHistoryResponse>(
        '/vtuagent/history'
    );

    return response.data;
}



export async function getTransactionById(id: string) {
    const response = await api.get(
        `/vtuagent/history/${id}`
    );

    return response.data;
}