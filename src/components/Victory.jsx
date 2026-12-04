import { NavLink } from "react-router"
import { useRunNavigation } from "../hooks/useRunNavigation"

export default function Victory()
{
    const { restartRun, resetRun } = useRunNavigation()

    return(
        <div className="resolution-screen">
            <h1 className="goldenrod">Victory</h1>
            <h2>You have held the line against 20 waves of enemies</h2>
            <p>Reset to go back to faction selection</p>
            <p>Restart run to start back from the shop with the same factions (you & enemy)</p>
            <div className="bottom-buttons2">
                <NavLink 
                    to="/organiser"
                    onClick={restartRun}
                    className="start-run">
                        Restart run
                </NavLink>
                <NavLink 
                    to="/" 
                    onClick={resetRun}
                    className="start-run">
                        Reset
                </NavLink>
            </div>
        </div>
    )
}