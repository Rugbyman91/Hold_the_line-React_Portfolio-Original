import React from 'react';
import { useGame } from '../context/GameContext'
import { getWave } from '../Data/waveManager.js'
import { MAX_WAVE } from '../Data/constants'
import { battleMechanics, createEnemyTeam, createBattleTeam } from '../game/battle'
import { animateAttack, animateHit } from '../game/battleAnimations'
import { BattleSlot } from '../components/CharacterSlot'
import Overlay from '../components/Overlay'
import Lost from "../components/Lose.jsx"
import Won from "../components/Win.jsx"
import Victory from "../components/Victory.jsx"

export default function Battle(){

    const {
        teamPlayer,
        selectedEnemyFaction,
        wave,
        setWallet,
        setWave,
        setIgnoreBattleProtection
    } = useGame()
    const currentWave = getWave(wave, selectedEnemyFaction)
    const battleBoardRef = React.useRef(null)
    const [battleTeam, setBattleTeam] = React.useState(() => createBattleTeam(teamPlayer))
    const [enemyTeam, setEnemyTeam] = React.useState(() => createEnemyTeam(currentWave))
    const [lost, setLost] = React.useState(false)
    const [won, setWon] = React.useState(false)
    const [victorious, setVictorious] = React.useState(false)

    const battleSpeed = React.useRef(1)

    function changeSpeed(speed) {
        battleSpeed.current = speed
    }

    // Het gevecht start één keer, wanneer de pagina opent
    React.useEffect(() => {

        let cancelled = false
        const sleep = ms => new Promise(r => setTimeout(r, ms))

        async function startBattle() {
            await sleep(1500)
            if (cancelled) return

            const result = await battleMechanics(
                battleTeam,
                enemyTeam,
                setBattleTeam,
                setEnemyTeam,
                animateAttack,
                animateHit,
                battleBoardRef,
                battleSpeed,
                () => cancelled
            )
            if (cancelled) return

            if (result === "lose") {
                setIgnoreBattleProtection(true)
                setLost(true);
                return
            }

            if (result === "win" && wave < MAX_WAVE) {
                const reward = currentWave.gold

                setWallet(prev => prev + reward)
                setWave(prev => prev + 1)

                setWon(true)
                return
            }

            if (result === "win" && wave === MAX_WAVE) {
                setIgnoreBattleProtection(true)
                setVictorious(true)
                return
            }
        }

        startBattle()
        return () => {
            cancelled = true
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    // De vijand staat gespiegeld: backline bovenaan, frontline onderaan
    const enemyOrder = [4, 5, 6, 7, 0, 1, 2, 3]
    const playerOrder = [0, 1, 2, 3, 4, 5, 6, 7]

    return(
        <>
            {lost && <Overlay><Lost /></Overlay>}
            {won && <Overlay><Won /></Overlay>}
            {victorious && <Overlay><Victory /></Overlay>}

            <h1>Battle Page</h1>

            <div className="character-container" ref={battleBoardRef}>
                <h2>Wave: {wave}</h2>

                <div className="player-board">
                    <div className="character-board">
                        {enemyOrder.map(index => (
                            <BattleSlot
                                key={`${index}-enemy`}
                                character={enemyTeam[index]}
                                index={index}
                                source="enemy"
                            />
                        ))}
                    </div>
                </div>

                <div className="player-board">
                    <div className="character-board">
                        {playerOrder.map(index => (
                            <BattleSlot
                                key={`${index}-team`}
                                character={battleTeam[index]}
                                index={index}
                                source="team"
                            />
                        ))}
                    </div>
                </div>
                <div className='battle-speed'>
                    <button onClick={() => changeSpeed(1)}>1x</button>
                    <button onClick={() => changeSpeed(0.5)}>2x</button>
                    <button onClick={() => changeSpeed(0.33)}>3x</button>
                </div>
            </div>
        </>
    )
}
