function slotClass(character) {
    if (!character) return "character-slot"
    return `character-slot ${character.evolved ? "evolved" : "normal"}`
}

export function CharacterSlot({ character, index, source, onDragStart, onDrop, onSelect }) {
    return (
        <div
            className={slotClass(character)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
                // anders ook drop op de shoprij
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

// data-index/source nodig voor animaties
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
