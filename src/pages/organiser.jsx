import React from 'react';
import { Link } from 'react-router'
import { useGame } from '../context/GameContext'
import { getCharacterById } from '../Data/Characters/characterManager'
import { rollShop, checkUpgrade } from '../game/shop'
import { SHOP_SIZE, TEAM_SIZE, BENCH_SIZE, REROLL_COST } from '../Data/constants'
import { CharacterSlot } from '../components/CharacterSlot'
import CharacterDetail from '../components/CharacterDetail'
import Overlay from '../components/Overlay'

export default function Organiser(){

    const { teamPlayer, benchPlayer, setTeamPlayer, setBenchPlayer, selectedFaction, wallet, setWallet, tier, wave } = useGame();
    const [selectedCharacter, setSelectedCharacter] = React.useState(null)
    const [draggedId, setDraggedId] = React.useState(null);
    const [shopCharacters, setShopCharacters] = React.useState(() => rollShop(selectedFaction, tier))
    const [paidReroll, setPaidReroll] = React.useState(false);

    // De eerste reroll per ronde is gratis, daarna kost het goud
    function rerollTheShop(){
        if(!paidReroll){
            setPaidReroll(true)
        }
        else if(wallet >= REROLL_COST){
            setWallet(prev => prev - REROLL_COST)
        }
        else{
            return
        }
        setShopCharacters(rollShop(selectedFaction, tier))
    }

    function handleDragStart(index, source) {
        setDraggedId({ index: index, source: source })
    }

    function handleDrop(targetIndex, targetSource) {
        // Iets van buiten het spel gesleept (tekst, bestand, ...)
        if (draggedId === null) return

        const sourceIndex = draggedId.index
        const source = draggedId.source
        const isPlayerSlot = (place) => place === "team" || place === "bench"

        if (source === "shop" && isPlayerSlot(targetSource)) {
            buyCharacter(sourceIndex, targetIndex, targetSource)
        }
        else if (isPlayerSlot(source) && targetSource === "shop") {
            sellCharacter(sourceIndex, source)
        }
        else if (isPlayerSlot(source) && isPlayerSlot(targetSource)) {
            moveCharacter(sourceIndex, source, targetIndex, targetSource)
        }

        setDraggedId(null)
    }

    // SHOP -> TEAM / BENCH
    function buyCharacter(shopIndex, targetIndex, targetSource) {
        const shopCharacter = shopCharacters[shopIndex]
        if (wallet < shopCharacter.price) return

        const targetArray = getArray(targetSource)
        if (targetArray[targetIndex] != null) return

        const character = getCharacterById(shopCharacter.id)
        targetArray[targetIndex] = character

        const newShop = [...shopCharacters]
        newShop[shopIndex] = null
        setShopCharacters(newShop)

        const team = targetSource === "team" ? targetArray : teamPlayer
        const bench = targetSource === "bench" ? targetArray : benchPlayer
        const upgraded = checkUpgrade(character.id, team, bench)
        setTeamPlayer(upgraded.team)
        setBenchPlayer(upgraded.bench)

        setWallet(prev => prev - character.price)
    }

    // TEAM / BENCH -> SHOP = verkopen
    function sellCharacter(sourceIndex, source) {
        const sourceArray = getArray(source)
        const sellValue = sourceArray[sourceIndex].sellValue
        setWallet(prev => prev + sellValue)
        sourceArray[sourceIndex] = null
        setArray(source, sourceArray)
    }

    // TEAM / BENCH -> TEAM / BENCH
    function moveCharacter(sourceIndex, source, targetIndex, targetSource) {
        const sourceArray = getArray(source)
        const targetArray = source === targetSource
            ? sourceArray
            : getArray(targetSource)

        const draggedCharacter = sourceArray[sourceIndex]
        const targetCharacter = targetArray[targetIndex]

        // Verplaatsen naar een lege slot of van plaats wisselen
        sourceArray[sourceIndex] = targetCharacter
        targetArray[targetIndex] = draggedCharacter

        setArray(source, sourceArray)
        setArray(targetSource, targetArray)
    }

    // Kopie van de array, zodat we de state niet rechtstreeks aanpassen
    function getArray(source) {
        if (source === "team") return [...teamPlayer]
        if (source === "bench") return [...benchPlayer]
    }

    function setArray(source, array) {
        if (source === "team") setTeamPlayer(array)
        if (source === "bench") setBenchPlayer(array)
    }

    function createSlots(amount, characters, source) {
        return Array.from({ length: amount }, (_, index) => (
            <CharacterSlot
                key={`${index}-${source}`}
                character={characters[index]}
                index={index}
                source={source}
                onDragStart={handleDragStart}
                onDrop={handleDrop}
                onSelect={setSelectedCharacter}
            />
        ))
    }

    return(
        <>
            <h1 className="indent">Shop Page</h1>
            {selectedCharacter && (
                <Overlay onClose={() => setSelectedCharacter(null)}>
                    <CharacterDetail character={selectedCharacter} />
                </Overlay>
            )}
            <div className="character-container">
                <h2>Upcoming wave: {wave}</h2>
                <div className="character-options"
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={() => handleDrop(null, "shop")}
                >
                    <div className='placeholder' />
                    {createSlots(SHOP_SIZE, shopCharacters, "shop")}
                    <div className='retry-roll'>
                        <img src='./assets/images/retry.png' onClick={() => rerollTheShop()}/>
                        {paidReroll && <span className='retry-roll-price'>{REROLL_COST}</span>}
                    </div>
                    <span className="wallet">Wallet: {wallet} <img src='./assets/images/gold.png' alt='Gold' /></span>
                </div>
                <div className="player-board">
                    <div className="character-board">
                        {createSlots(TEAM_SIZE, teamPlayer, "team")}
                    </div>
                </div>
                <div className="character-options">
                    {createSlots(BENCH_SIZE, benchPlayer, "bench")}
                </div>
                {teamPlayer.some(character => character !== null) && <Link to="/battle" className="start-battle">Start Battle</Link>}
            </div>
        </>
    )
}
