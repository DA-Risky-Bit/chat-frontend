type AvatarProps = {
    src: string;
    name: string;
    online?: boolean; // leave out to hide the status dot
    className?: string;
};

export default function Avatar({ src, name, online, className = "size-12" }: AvatarProps) {
    return (
        <div className={`relative shrink-0 ${className}`}>
            <img className="size-full rounded-[10%] object-cover" src={src} alt={`${name} avatar`} />
            {online !== undefined && (
                <span className={`absolute -right-0.5 -bottom-0.5 size-3 rounded-full ${online ? "bg-online" : "bg-offline"}`} />
            )}
        </div>
    );
}
