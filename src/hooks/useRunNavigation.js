import { useNavigate } from "react-router"
import { useGame } from "../context/GameContext"

// eerst navigeren, dan resetten (anders stuurt BattleProtection naar home)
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
