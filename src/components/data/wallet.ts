
export type WalletData = {
    _id: string;
    wallet: string;
    balance: number;
    expenses: number;
    profit: number;
    totalFunded: number;
    createdAt: string;
    updatedAt: string;
    __v: number;
};

export type WalletResponse = {
    message: string;
    wallet: WalletData;
};