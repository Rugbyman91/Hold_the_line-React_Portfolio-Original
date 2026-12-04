import React from "react"
import { getEnemyFaction } from "../components/Functions/BattleFunctions"
import { getTier } from "../game/shop"
import {
    STARTING_GOLD,
    STARTING_WAVE,
    STANDARD_AMOUNT_FACTIONS,
    emptyTeam,
    emptyBench
} from "../Data/constants"

// Alle state van een run op één plek. Layout geeft dit door via GameContext.
export function useGameState(){

    const [teamPlayer, setTeamPlayer] = React.useState(emptyTeam)
    const [benchPlayer, setBenchPlayer] = React.useState(emptyBench)
    const [selectedEnemyFaction, setSelectedEnemyFaction] = React.useState(null)
    const [wallet, setWallet] = React.useState(STARTING_GOLD)
    const [wave, setWave] = React.useState(STARTING_WAVE)
    const [selectedFaction, setSelectedFaction] = React.useState([])
    const [amountOfFactions, setAmountOfFactions] = React.useState(STANDARD_AMOUNT_FACTIONS)
    const [ignoreBattleProtection, setIgnoreBattleProtection] = React.useState(false)
    const tier = getTier(wave)

    function RestartSameFactions(){
        setTeamPlayer(emptyTeam())
        setBenchPlayer(emptyBench())
        setWallet(STARTING_GOLD)
        setWave(STARTING_WAVE)
    }

    function ResetGame(){
        RestartSameFactions()
        setSelectedEnemyFaction(null)
        setAmountOfFactions(STANDARD_AMOUNT_FACTIONS)
        setSelectedFaction([])
    }

    function ConfirmFaction(factions){
        setSelectedEnemyFaction(getEnemyFaction(factions))
    }

    return {
        teamPlayer,
        setTeamPlayer,
        benchPlayer,
        setBenchPlayer,
        selectedFaction,
        setSelectedFaction,
        selectedEnemyFaction,
        amountOfFactions,
        setAmountOfFactions,
        wallet,
        setWallet,
        wave,
        setWave,
        tier,
        ConfirmFaction,
        ResetGame,
        RestartSameFactions,
        ignoreBattleProtection,
        setIgnoreBattleProtection
    }
}
