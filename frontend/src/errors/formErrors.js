// Errors that come back from the server after the browser-side check already passed:
//  - 400/409 with field errors -> show the bubble on that field (same look as browser errors)
//  - anything else (wrong password, network down, rate limit...) -> toast

export function showApiError(err, { setError, toast }) {
    const entries = Object.entries(err.fieldErrors || {});
    if(entries.length === 0){
        toast.error(err.message || "Something went wrong");
        return;
    }

    entries.forEach(([name, messages], index) => {
        setError(name, {
            type: "server",
            message: messages[0]
        }, { shouldFocus: index === 0 });
    });
}