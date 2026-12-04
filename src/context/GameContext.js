import React from "react"

export const GameContext = React.createContext(null)

// Elke pagina of component haalt de game-state op met useGame()
export function useGame(){
    return React.useContext(GameContext)
}
