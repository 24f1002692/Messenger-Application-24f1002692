export default function CenteredCard({ title, subtitle, footer, children }){
    return (
        <div>
            <div>
                <h1>{title}</h1>
                {subtitle && <p>{subtitle}</p>}
                <div>{children}</div>
                {footer && <p>{footer}</p>}
            </div>
        </div>
    );
}