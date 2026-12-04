import React from "react"

export const GameContext = React.createContext(null)

export function useGame(){
    return React.useContext(GameContext)
}
