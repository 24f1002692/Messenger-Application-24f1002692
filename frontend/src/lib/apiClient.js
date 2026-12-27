const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// One error type for everything the API can go wrong with
export class ApiError extends Error {
    constructor(status, data = {}){
        super(data?.error || "Something went wrong");
        this.name = "ApiError";
        this.status = status;
        this.fieldErrors = data?.fieldErrors || (data?.field ? { [data.field]: [data.error] } : {});
    }
}

export async function request(method, path, body){
    let res;
    const hasBody = body !== undefined;
    try{
        res = await fetch(`${API_URL}/api${path}`, {
            method,
            credentials: "include",
            headers: hasBody ? {"Content-Type": "application/json"} : undefined,
            body: hasBody ? JSON.stringify(body) : undefined
        });
    } catch {
        throw new ApiError(0, {
            error: "Cannot reach the server. Please try again later"
        });
    }

    const data = await res.json().catch(() => ({}));
    if(!res.ok){
        throw new ApiError(res.status, data);
    }
    return data;
}