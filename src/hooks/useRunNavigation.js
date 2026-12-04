import { useNavigate } from "react-router"
import { useGame } from "../context/GameContext"

// Knoppen op het eindscherm van een gevecht.
// Eerst de battle-pagina verlaten, pas daarna het team leegmaken:
// anders ziet BattleProtection nog even een leeg team en stuurt die je naar Home.
export function useRunNavigation() {
    const navigate = useNavigate()
    const { RestartSameFactions, ResetGame } = useGame()

    async function restartRun(event) {
        event.preventDefault()
        await navigate("/organiser", { flushSync: true })
        RestartSameFactions()
    }

    async function resetRun(event) {
        event.preventDefault()
        await navigate("/", { flushSync: true })
        ResetGame()
    }

    return { restartRun, resetRun }
}
