export const ACCENT = "#4A3DE0";

export type Status = "success" | "pending" | "failed";

export type Recharge = {
    id: string;
    network: string;
    color: string;
    type: "Airtime" | "Data";
    detail: string;
    phone: string;
    amount: number;
    date: string;
    status: Status;
};

export const HISTORY: Recharge[] = [
    { id: "1", network: "MTN", color: "#FFCC00", type: "Data", detail: "2GB • 30 days", phone: "0803 456 7821", amount: 1500, date: "Today, 2:14 PM", status: "success" },
    { id: "2", network: "Airtel", color: "#E40000", type: "Airtime", detail: "Top up", phone: "0802 119 4430", amount: 500, date: "Today, 9:40 AM", status: "success" },
    { id: "3", network: "Glo", color: "#50B651", type: "Data", detail: "5GB • 14 days", phone: "0805 778 2096", amount: 1000, date: "Yesterday", status: "pending" },
    { id: "4", network: "9mobile", color: "#006B3F", type: "Airtime", detail: "Top up", phone: "0809 332 1587", amount: 200, date: "2 Dec", status: "failed" },
    { id: "5", network: "MTN", color: "#FFCC00", type: "Airtime", detail: "Top up", phone: "0803 456 7821", amount: 1000, date: "1 Dec", status: "success" },
];

export const STATUS = {
    success: { label: "Successful", color: "#16A34A", icon: "checkmark-circle" },
    pending: { label: "Pending", color: "#F59E0B", icon: "time" },
    failed: { label: "Failed", color: "#DC2626", icon: "close-circle" },
} as const;