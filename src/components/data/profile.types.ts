export type TopUp = {
    _id: string;
    network: string;
    type: 'AIRTIME' | 'DATA';
    phone: string;
    amount?: number;
    price: number;
    category?: string;
    dataValue?: string;
    userId: string;
    createdAt: string;
    updatedAt: string;
};

export type TransactionHistoryResponse = {
    message: string;
    topUps: TopUp[];
};

export type UserProfile = {
    _id: string;
    veltrixId: string;
    userId: string;
    firstname: string;
    lastname: string;
    middlename?: string;
    country: string;
    state: string;
    occupation: string;
    address: string;
    createdAt: string;
    updatedAt: string;
};

export type ProfileResponse = {
    message: string;
    profile: UserProfile;
};


export type ProfileTheme = {
    bg: string;
    text: string;
    card: string;
    border: string;
    muted: string;
    accent: string;
    accentSoft: string;
};

export type RowProps = {
    icon: string;
    label: string;
    value: string;
    theme: ProfileTheme;
    last?: boolean;
};


export type SectionProps = {
    title: string;
    theme: ProfileTheme;
    children: React.ReactNode;
};