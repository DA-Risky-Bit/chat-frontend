import "../app.css"

type DMProps = {
    id: string;
    name: string;
    status: boolean;
    setActive: (id: string) => void;
    active: string;
    pfp: string;
};

export default function DM({ id, name, status, setActive, active, pfp }: DMProps) {

    return (
        <div className={active === id ? "dm-container dm-active" : "dm-container"} onClick={() => setActive(id)}>
            <img className="pfp" src={`data:image/png;base64,${pfp}`} alt={`${name} avatar`}></img>
            <div>
                <p className="accent-header">{name}</p>
                <p>{status ? 'Online' : 'Offline'}</p>
            </div>
        </div>
    );
}
