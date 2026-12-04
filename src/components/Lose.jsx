import { NavLink } from "react-router"
import { useRunNavigation } from "../hooks/useRunNavigation"

export default function Lose()
{
    const { restartRun, resetRun } = useRunNavigation()

    return(
        <div className="resolution-screen">
            <h1 className="scarlet">You lost</h1>
            <h2>The enemy broke through our line</h2>
            <p>Reset to go back to faction selection</p>
            <p>Restart to go back to faction selection with the same factions selected</p>
            <div className="bottom-buttons">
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
