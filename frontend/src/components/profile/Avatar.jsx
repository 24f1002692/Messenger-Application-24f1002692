export default function Avatar({ name = "?", src, className="h-9 w-9 text-sm" }) {
    if(src){
        return (
            <img src={src} alt="" className={`object-cover rounded-full ${className}`} />
        );
    }

    return (
        <span className={`flex items-center justify-center bg-brand font-semibold uppercase text-white rounded-full ${className}`}>
            {name[0]}
        </span>
    )
}