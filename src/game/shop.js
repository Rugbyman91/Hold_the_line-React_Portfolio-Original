import { baseCharacters, getEvoCharacterById } from "../Data/Characters/characterManager"
import { SHOP_SIZE } from "../Data/constants"

export function getTier(wave){
    if (wave <= 2) return 1;
    if (wave <= 5) return 2;
    if (wave <= 8) return 3;
    if (wave <= 10) return 4;
    return 5;
}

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

    // tier 1: altijd een knight
    if (tier < 2 && !options.some(char => char.class === "knight")) {
        const knight = factionCharacters.find(char => char.class === "knight")

        if (knight) {
            const randomSlot = Math.floor(Math.random() * SHOP_SIZE)
            options[randomSlot] = knight
        }
    }

    return options
}

// 3 dezelfde -> evolved
export function checkUpgrade(characterId, team, bench) {

    const newTeam = [...team]
    const newBench = [...bench]

    const teamMatches = findMatches(newTeam, characterId)
    const benchMatches = findMatches(newBench, characterId)

    if (teamMatches.length + benchMatches.length < 3) {
        return { team: newTeam, bench: newBench }
    }

    // alles weg
    teamMatches.forEach(index => { newTeam[index] = null })
    benchMatches.forEach(index => { newBench[index] = null })

    // evolved op plaats van de eerste, team voor bench
    const upgradedCharacter = getEvoCharacterById(characterId)

    if (teamMatches.length > 0) {
        newTeam[teamMatches[0]] = upgradedCharacter
    } else {
        newBench[benchMatches[0]] = upgradedCharacter
    }

    return { team: newTeam, bench: newBench }
}

function findMatches(characters, characterId) {
    return characters
        .map((character, index) =>
            character?.id === characterId && !character.evolved
            ? index : null
        )
        .filter(index => index !== null)
}
