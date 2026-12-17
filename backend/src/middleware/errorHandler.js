// Must be registered last. Express recognises error handlers by their 4 arguments.

export function errorHandler(err, req, res, next){
    if(res.headersSent) return next(err);
    if(err.type === "entity.parse.failed"){
        return res.status(400).json({
            error: "Invalid json body"
        });
    }
    if (err.type === 'entity.too.large') {
        return res.status(413).json({ 
            error: 'Request body too large' 
        });
    }
    console.error('Unhandled error:', err);
    res.status(500).json({ 
        error: 'Internal server error' 
    });   // never leak details to clients
}