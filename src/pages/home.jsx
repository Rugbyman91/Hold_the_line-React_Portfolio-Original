import React from "react";
import { NavLink } from "react-router"
import { useGame } from "../context/GameContext"
import { factions } from "../Data/Characters/characterManager";
import { MAX_AMOUNT_FACTIONS } from "../Data/constants"
import HowToPlay from "../components/HowToPlay"
import Overlay from "../components/Overlay"

export default function Home() {

    const { selectedFaction, setSelectedFaction, amountOfFactions, setAmountOfFactions,
            ConfirmFaction, RestartSameFactions } = useGame();
    const [showHowTo, setShowHowTo] = React.useState(false)

    function selectFaction(faction){
        const newFaction = selectedFaction.includes(faction)
            ? selectedFaction.filter(item => item !== faction)
            : [...selectedFaction, faction]
        if(newFaction.length <= amountOfFactions) { setSelectedFaction(newFaction) }
    }

    function lowerAmountOfFactions(){
        if(amountOfFactions <= 1) return

        setAmountOfFactions(amountOfFactions - 1)
        if(selectedFaction.length > amountOfFactions - 1){
            setSelectedFaction(selectedFaction.slice(0, amountOfFactions - 1))
        }
    }

    function raiseAmountOfFactions(){
        if(amountOfFactions < MAX_AMOUNT_FACTIONS){
            setAmountOfFactions(amountOfFactions + 1)
        }
    }

    // Een nieuwe run begint altijd met een leeg team, startgoud en wave 1
    function startRun(){
        RestartSameFactions()
        ConfirmFaction(selectedFaction)
    }

    return (
        <>
            {showHowTo && (
                <Overlay onClose={() => setShowHowTo(false)}>
                    <HowToPlay />
                </Overlay>
            )}
            <div className="home-background">
                <h1>Select your factions</h1>
                <div className="chosen-faction-container">
                    <p>
                        Select {amountOfFactions} factions to start your run{selectedFaction.length < 1 ? "." : ":"}
                    </p>
                    {selectedFaction.map(faction => (
                        <span
                            className={faction} key={faction}
                            onClick={() => selectFaction(faction)}>
                            {faction}
                        </span>
                    ))}
                </div>
                <div className="faction-amount">
                    <button onClick={lowerAmountOfFactions}>-</button>
                    <span>{selectedFaction.length} / {amountOfFactions}</span>
                    <button onClick={raiseAmountOfFactions}>+</button>
                </div>
            </div>

            <nav className="faction-navigation">
                {factions.map(faction => (
                    <button
                        key={faction}
                        className={`nav-button ${selectedFaction.includes(faction) ? "selected" : ""}`}
                        onClick={() => selectFaction(faction)}
                    >
                        {faction}
                    </button>
                ))}
            </nav>

            <div className="bottom-buttons">
                <button className="start-run" onClick={() => setShowHowTo(true)}>How to play</button>
                {selectedFaction.length === amountOfFactions && (
                    <NavLink to="/organiser" className="start-run" onClick={startRun}>
                        Start Run
                    </NavLink>
                )}
            </div>
        </>
    )
}
