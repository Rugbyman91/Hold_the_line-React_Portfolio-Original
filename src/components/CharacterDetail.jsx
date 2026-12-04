// Grote kaart van een unit, verschijnt als je in de shop op een unit klikt
export default function CharacterDetail({ character }) {
    return (
        <div
            className={`character-detail ${character.evolved ? "evolved" : "normal"}`}
            onClick={(event) => event.stopPropagation()}
        >
            <h2>{character.name}</h2>
            <img src={character.detailImage} alt={character.name} />
            <p>Class: {character.class}</p>
        </div>
    )
}
