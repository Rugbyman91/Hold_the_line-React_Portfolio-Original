import { Navigate, Outlet } from "react-router"
import { useGame } from "../context/GameContext"

export function ShopProtection() {
    const { selectedFaction } = useGame()

    if (selectedFaction.length === 0) {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}

export function BattleProtection() {
    const { selectedEnemyFaction, teamPlayer, ignoreBattleProtection } = useGame()

    const hasTeam = teamPlayer.some(character => character !== null)

    if (selectedEnemyFaction === null || (!hasTeam && !ignoreBattleProtection)) {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}
