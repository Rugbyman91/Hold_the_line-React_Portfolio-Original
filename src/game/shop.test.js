import { describe, it, expect } from "vitest"
import { getTier, rollShop, checkUpgrade } from "./shop"
import { getCharacterById } from "../Data/Characters/characterManager"
import { emptyTeam, emptyBench, SHOP_SIZE } from "../Data/constants"

const KNIGHT_ID = 1 // human knight
const ARCHER_ID = 2 // human archer

describe("getTier", () => {
    it("geeft de juiste tier per wave", () => {
        expect(getTier(1)).toBe(1)
        expect(getTier(2)).toBe(1)
        expect(getTier(3)).toBe(2)
        expect(getTier(6)).toBe(3)
        expect(getTier(10)).toBe(4)
        expect(getTier(11)).toBe(5)
    })
})

describe("rollShop", () => {
    it("geeft 3 units uit de gekozen factions", () => {
        for (let i = 0; i < 50; i++) {
            const shop = rollShop(["orc", "elf"], 4)
            expect(shop).toHaveLength(SHOP_SIZE)
            shop.forEach(character => {
                expect(["orc", "elf"]).toContain(character.race)
            })
        }
    })

    it("geeft geen units boven de huidige tier", () => {
        for (let i = 0; i < 50; i++) {
            rollShop(["human"], 2).forEach(character => {
                expect(character.tier).toBeLessThanOrEqual(2)
            })
        }
    })

    it("heeft in tier 1 altijd minstens één knight", () => {
        for (let i = 0; i < 50; i++) {
            const shop = rollShop(["dwarf", "beast"], 1)
            expect(shop.some(character => character.class === "knight")).toBe(true)
        }
    })

    it("geeft een lege shop zonder factions", () => {
        expect(rollShop([], 1)).toEqual([])
    })
})

describe("checkUpgrade", () => {
    it("doet niets met minder dan 3 dezelfde units", () => {
        const team = emptyTeam()
        team[0] = getCharacterById(KNIGHT_ID)
        team[1] = getCharacterById(KNIGHT_ID)

        const result = checkUpgrade(KNIGHT_ID, team, emptyBench())

        expect(result.team).toEqual(team)
    })

    it("maakt van 3 units in het team één evolved unit op de eerste plaats", () => {
        const team = emptyTeam()
        team[2] = getCharacterById(KNIGHT_ID)
        team[5] = getCharacterById(KNIGHT_ID)
        team[6] = getCharacterById(KNIGHT_ID)

        const result = checkUpgrade(KNIGHT_ID, team, emptyBench())

        expect(result.team[2].evolved).toBe(true)
        expect(result.team[2].id).toBe(KNIGHT_ID)
        expect(result.team[5]).toBeNull()
        expect(result.team[6]).toBeNull()
    })

    it("zet de evolved unit liefst in het team, ook als er meer op de bench staan", () => {
        const team = emptyTeam()
        const bench = emptyBench()
        team[3] = getCharacterById(KNIGHT_ID)
        bench[0] = getCharacterById(KNIGHT_ID)
        bench[1] = getCharacterById(KNIGHT_ID)

        const result = checkUpgrade(KNIGHT_ID, team, bench)

        expect(result.team[3].evolved).toBe(true)
        expect(result.bench).toEqual(emptyBench())
    })

    it("zet de evolved unit op de bench als er geen in het team staat", () => {
        const bench = emptyBench()
        bench[1] = getCharacterById(KNIGHT_ID)
        bench[2] = getCharacterById(KNIGHT_ID)
        bench[4] = getCharacterById(KNIGHT_ID)

        const result = checkUpgrade(KNIGHT_ID, emptyTeam(), bench)

        expect(result.bench[1].evolved).toBe(true)
        expect(result.bench[2]).toBeNull()
        expect(result.bench[4]).toBeNull()
    })

    it("telt evolved units en andere units niet mee", () => {
        const team = emptyTeam()
        team[0] = checkUpgrade(KNIGHT_ID,
            [getCharacterById(KNIGHT_ID), getCharacterById(KNIGHT_ID), getCharacterById(KNIGHT_ID)],
            []
        ).team[0]
        team[1] = getCharacterById(KNIGHT_ID)
        team[2] = getCharacterById(ARCHER_ID)
        team[3] = getCharacterById(KNIGHT_ID)

        const result = checkUpgrade(KNIGHT_ID, team, emptyBench())

        expect(result.team).toEqual(team)
    })

    it("past het originele team en de bench niet aan", () => {
        const team = emptyTeam()
        const bench = emptyBench()
        team[0] = getCharacterById(KNIGHT_ID)
        bench[0] = getCharacterById(KNIGHT_ID)
        bench[1] = getCharacterById(KNIGHT_ID)
        const teamBefore = [...team]
        const benchBefore = [...bench]

        checkUpgrade(KNIGHT_ID, team, bench)

        expect(team).toEqual(teamBefore)
        expect(bench).toEqual(benchBefore)
    })
})
