// Donkere achtergrond over het scherm. Met onClose sluit een klik ernaast de overlay.
export default function Overlay({ onClose, children }) {
    return (
        <div className="overlay" onClick={onClose}>
            {children}
        </div>
    )
}
