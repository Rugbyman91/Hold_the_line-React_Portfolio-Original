import { Outlet } from "react-router"
import Header from "./Header"
import Footer from "./Footer"
import { GameContext } from "../context/GameContext"
import { useGameState } from "../hooks/useGameState"
import { SvgDefs } from "./StatBadge"

export default function Layout(){

    const game = useGameState()

    return(
        <GameContext value={game}>
            <SvgDefs />
            <div className="layout">
                <Header resetGame={game.ResetGame} />
                <main>
                    <Outlet />
                </main>
                <Footer />
            </div>
        </GameContext>
    )
}
