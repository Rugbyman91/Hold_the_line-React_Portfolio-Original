import { describe, it, expect } from "vitest"
import {
    selectAttacker,
    selectDefender,
    getEnemyFaction,
    createBattleTeam,
    createEnemyTeam,
    battleMechanics
} from "./battle"
import { getCharacterById, factions } from "../Data/Characters/characterManager"
import { getWave } from "../Data/waveManager"
import { emptyTeam, MAX_WAVE } from "../Data/constants"

const unit = (hp, strength) => ({ name: "test", hp, strength })

describe("selectAttacker", () => {
    it("neemt de eerste levende unit vanaf de startpositie", () => {
        const team = emptyTeam()
        team[2] = unit(10, 1)
        team[5] = unit(10, 1)

        expect(selectAttacker(team, 0)).toBe(2)
        expect(selectAttacker(team, 3)).toBe(5)
    })

    it("begint opnieuw vooraan als het einde bereikt is", () => {
        const team = emptyTeam()
        team[1] = unit(10, 1)

        expect(selectAttacker(team, 6)).toBe(1)
    })

    it("geeft null als niemand meer leeft", () => {
        expect(selectAttacker(emptyTeam(), 0)).toBeNull()
    })
})

describe("selectDefender", () => {
    it("valt altijd eerst de frontrow aan", () => {
        const team = emptyTeam()
        team[3] = unit(10, 1)
        team[4] = unit(10, 1)
        team[7] = unit(10, 1)

        for (let i = 0; i < 20; i++) {
            expect(selectDefender(team)).toBe(3)
        }
    })

    it("valt de backrow aan als de frontrow dood is", () => {
        const team = emptyTeam()
        team[6] = unit(10, 1)

        expect(selectDefender(team)).toBe(6)
    })

    it("geeft null als niemand meer leeft", () => {
        expect(selectDefender(emptyTeam())).toBeNull()
    })
})

describe("getEnemyFaction", () => {
    it("kiest nooit een faction van de speler", () => {
        for (let i = 0; i < 50; i++) {
            const enemy = getEnemyFaction(["human", "orc"])
            expect(factions).toContain(enemy)
            expect(["human", "orc"]).not.toContain(enemy)
        }
    })
})

describe("createBattleTeam", () => {
    it("maakt kopieën, zodat het gevecht het team in de shop niet aanpast", () => {
        const team = emptyTeam()
        team[0] = getCharacterById(1)

        const battleTeam = createBattleTeam(team)
        battleTeam[0].hp = 0

        expect(team[0].hp).toBeGreaterThan(0)
    })
})

describe("waves", () => {
    it("elke wave maakt voor elke faction de juiste vijanden", () => {
        factions.forEach(faction => {
            for (let wave = 1; wave <= MAX_WAVE; wave++) {
                const enemyTeam = createEnemyTeam(getWave(wave, faction))

                enemyTeam.forEach(enemy => {
                    if (enemy !== null) {
                        expect(enemy.race).toBe(faction)
                    }
                })
                expect(enemyTeam.some(enemy => enemy !== null)).toBe(true)
            }
        })
    })
})

describe("battleMechanics", () => {
    const noAnimation = async () => {}
    const noSetter = () => {}
    const instant = { current: 0 }

    function fight(playerTeam, enemyTeam) {
        return battleMechanics(
            playerTeam, enemyTeam, noSetter, noSetter,
            noAnimation, noAnimation, null, instant, () => false
        )
    }

    it("de speler wint als alle vijanden dood zijn", async () => {
        const player = emptyTeam()
        const enemy = emptyTeam()
        player[0] = unit(100, 50)
        enemy[0] = unit(40, 1)

        expect(await fight(player, enemy)).toBe("win")
    })

    it("de speler verliest als het hele team dood is", async () => {
        const player = emptyTeam()
        const enemy = emptyTeam()
        player[0] = unit(10, 1)
        enemy[0] = unit(100, 50)

        expect(await fight(player, enemy)).toBe("lose")
    })

    it("de speler valt eerst aan", async () => {
        const player = emptyTeam()
        const enemy = emptyTeam()
        player[0] = unit(10, 10)
        enemy[0] = unit(10, 10)

        expect(await fight(player, enemy)).toBe("win")
    })
})
