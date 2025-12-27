export const BASE_URL = import.meta.env.VITE_BACKEND_URL

export const API_PATHS = {
    AUTH: {
        LOGIN: "/api/auth/login",
        REGISTER: "/api/auth/register",
        GET_USER_INFO: "/api/auth/getUser"
    },
    TRANSACTION: {
        FETCH: "/api/transactions",
        ADD: "/api/transactions",
        UPDATE: (transactionId) => `/api/transactions/${transactionId}`,
        DELETE: (transactionId) => `/api/transactions/${transactionId}`,
        DOWNLOAD: "/api/transactions/downloadexcel",
        SCAN: "/api/transactions/scanreceipt"
    },
    DASHBOARD: "/api/dashboard"
}
