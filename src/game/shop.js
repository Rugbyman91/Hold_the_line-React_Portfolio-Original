import { baseCharacters, getEvoCharacterById } from "../Data/Characters/characterManager"
import { SHOP_SIZE } from "../Data/constants"

// Hoe verder je geraakt, hoe sterker de units in de shop
export function getTier(wave){
    if (wave <= 2) return 1;
    if (wave <= 5) return 2;
    if (wave <= 8) return 3;
    if (wave <= 10) return 4;
    return 5;
}

// Geeft 3 willekeurige units uit de gekozen factions terug
export function rollShop(selectedFaction, tier) {

    const factionCharacters = baseCharacters.filter(
        character =>
            selectedFaction.includes(character.race) &&
            character.tier <= tier
    )

    if (factionCharacters.length === 0) {
        return []
    }

    const options = []

    for (let i = 0; i < SHOP_SIZE; i++) {
        const randomIndex = Math.floor(Math.random() * factionCharacters.length)
        options.push(factionCharacters[randomIndex])
    }

    // In tier 1 zit er altijd minstens één knight in de shop
    if (tier < 2 && !options.some(char => char.class === "knight")) {
        const knight = factionCharacters.find(char => char.class === "knight")

        if (knight) {
            const randomSlot = Math.floor(Math.random() * SHOP_SIZE)
            options[randomSlot] = knight
        }
    }

    return options
}

// Bij 3 dezelfde base units worden ze samengevoegd tot één evolved unit.
// Geeft een nieuw team en een nieuwe bench terug.
export function checkUpgrade(characterId, team, bench) {

    const newTeam = [...team]
    const newBench = [...bench]

    const teamMatches = findMatches(newTeam, characterId)
    const benchMatches = findMatches(newBench, characterId)

    if (teamMatches.length + benchMatches.length < 3) {
        return { team: newTeam, bench: newBench }
    }

    // Alle exemplaren weghalen
    teamMatches.forEach(index => { newTeam[index] = null })
    benchMatches.forEach(index => { newBench[index] = null })

    // De evolved unit komt op de plaats van het eerste exemplaar, liefst in het team
    const upgradedCharacter = getEvoCharacterById(characterId)

    if (teamMatches.length > 0) {
        newTeam[teamMatches[0]] = upgradedCharacter
    } else {
        newBench[benchMatches[0]] = upgradedCharacter
    }

    return { team: newTeam, bench: newBench }
}

// Indexen van de niet-evolved units met dit id
function findMatches(characters, characterId) {
    return characters
        .map((character, index) =>
            character?.id === characterId && !character.evolved
            ? index : null
        )
        .filter(index => index !== null)
}
