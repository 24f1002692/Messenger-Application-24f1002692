export function startKeepAlive(
    baseUrl = process.env.RENDER_EXTERNAL_URL,
    intervalMs = 10*60*1000, fetchFn = fetch
){
    if(!baseUrl) return null;
    const ping = async() => {
        try {
            const res = await fetchFn(`${baseUrl}/api/health`, {
                signal: AbortSignal.timeout(30_000)
            });

            if(!res.ok) console.error(`Keep-alive failed: ${res.status}`);

        }catch(err){
            console.error("Keep-Alive failed:", err.message);
        }
    }

    console.log(`Keep-alive started for ${baseUrl}/api/health`);
    return setInterval(ping, intervalMs).unref();
}