// Klasse van een slot: leeg, gewone unit of evolved unit
function slotClass(character) {
    if (!character) return "character-slot"
    return `character-slot ${character.evolved ? "evolved" : "normal"}`
}

// Slot in de shop, het team of de bench: units kan je slepen en aanklikken
export function CharacterSlot({ character, index, source, onDragStart, onDrop, onSelect }) {
    return (
        <div
            className={slotClass(character)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
                // Niet ook nog eens laten afhandelen door de rij rond het slot
                event.stopPropagation()
                onDrop(index, source)
            }}
        >
            {character && (
                <div>
                    <h4>{character.name}</h4>

                    <div
                        className="card"
                        data-index={index}
                        data-source={source}
                        draggable
                        onDragStart={() => onDragStart(index, source)}
                        onClick={() => onSelect(character)}
                    >
                        <img src={character.image} alt={character.name} />
                    </div>

                    <div className="card-details">
                        <span className="hp">{character.hp}</span>
                        {source === "shop" && (
                            <span className="gold">{character.price}</span>
                        )}
                        <span className="strength">{character.strength}</span>
                    </div>
                </div>
            )}
        </div>
    )
}

// Slot tijdens het gevecht: data-index en data-source zijn nodig voor de animaties
export function BattleSlot({ character, index, source }) {
    return (
        <div
            className={slotClass(character)}
            data-index={index}
            data-source={source}
        >
            {character && (
                <>
                    <h4>{character.name}</h4>

                    <div className="card">
                        <img src={character.image} alt={character.name} />
                    </div>

                    <div className="card-details">
                        <span className="hp">{character.hp}</span>
                        <span className="strength">{character.strength}</span>
                    </div>
                </>
            )}
        </div>
    )
}
