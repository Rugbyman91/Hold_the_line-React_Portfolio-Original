export default function Overlay({ onClose, children }) {
    return (
        <div className="overlay" onClick={onClose}>
            {children}
        </div>
    )
}
