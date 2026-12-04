export default function HowToPlay(){
    return(
        <div className="HowToPlay">
            <h1>How to play</h1>

            <p>
                Enemy armies are marching towards you. Build an army, place it in formation and survive
                20 waves of enemies to win the game. Every battle you win gives you gold to make your army stronger.
            </p>

            <hr />
            <h2>1. Choose your factions</h2>

            <img src="./HowToPlay/FactionScreen.png" alt="Faction selection screen" className="HowToPlay-image"/>

                <p>
                    <span className="red">Amount of factions:</span> Choose with how many factions (1 to 5) you want to
                    play. More factions means more different units in the shop, but it will be harder to find 3 of the same unit.
                </p>
                <p>
                    <span className="purple">The factions:</span> Click a faction to take it with you, click it again to
                    remove it. Chosen factions get a golden border. The enemy will always be a faction you did not choose.
                </p>
                <p>
                    <span className="green">Start run:</span> This button appears when you have chosen the right amount
                    of factions.
                </p>

            <hr />
            <h2>2. The units</h2>

                <div className="card-explaination">
                    <img src="./HowToPlay/card-detail.png" alt="A unit card" />
                    <div>
                        <p><span className="red">Hp:</span> The health points of a unit. When they reach 0, the unit is defeated.</p>
                        <p><span className="yellow">Gold:</span> The price of a unit. You only see this in the shop.</p>
                        <p><span className="purple">Strength:</span> The damage a unit deals with every attack.</p>
                    </div>
                </div>
                <p>Click on a unit to see a bigger picture and its class.</p>

            <hr />
            <h2>3. The shop</h2>

            <img src="./HowToPlay/ShopScreen.png" alt="The shop" className="HowToPlay-image"/>

                <p>
                    <span className="red">The shop:</span> These 3 units are for sale. Buy a unit by dragging it to an
                    empty spot in your army or on your bench. In later waves stronger units will appear in the shop.
                </p>
                <p>
                    <span className="green">Reroll button:</span> Gives you 3 new units to choose from. Your first reroll
                    every round is free, every next reroll costs 1 gold.
                </p>
                <p>
                    <span className="purple">Your wallet:</span> The gold you have. Gold you don't spend stays in your
                    wallet for the next round.
                </p>

            <img src="./HowToPlay/ShopScreen3.png" alt="Selling and evolving units" className="HowToPlay-image"/>

                <p>
                    <span className="yellow">Selling:</span> Drag a unit from your army or bench back to the shop to sell
                    it. A normal unit gives you 1 gold, an evolved unit 3 gold.
                </p>
                <p>
                    <span className="orange">Evolving:</span> When you own 3 of the same unit, they combine into one
                    evolved unit with a golden card. An evolved unit is a lot stronger, but cannot evolve again.
                </p>

            <hr />
            <h2>4. Your army</h2>

            <img src="./HowToPlay/ShopScreen2.png" alt="Your army and bench" className="HowToPlay-image"/>

                <p>
                    <span className="red">Your army:</span> These units fight in the next battle. The top row is the
                    frontline, the bottom row is the backline. You can drag units around to change your formation.
                </p>
                <p>
                    <span className="green">The bench:</span> Units on the bench do not fight. Keep units here that you
                    want to use later, or that you are saving up to evolve.
                </p>
                <p>
                    <span className="orange">Start battle:</span> This button appears when there is at least one unit in
                    your army. Click it to fight the next wave.
                </p>

            <hr />
            <h2>5. The battle</h2>

            <img src="./HowToPlay/BattleScreen.png" alt="The battle" className="HowToPlay-image"/>

                <p>
                    <span className="green">The enemy army:</span> The enemy stands opposite of you, so their frontline is
                    the row closest to your army.
                </p>
                <p>
                    <span className="orange">Battle speed:</span> Play the battle 1, 2 or 3 times as fast. The speed has
                    no influence on the outcome of the fight.
                </p>

            <hr />
            <h2>Rules of combat</h2>
                <ul>
                    <li>The battle plays automatically, you can only watch.</li>
                    <li>You and the enemy take turns: one of your units attacks, then one enemy unit, and so on.
                        You always attack first.</li>
                    <li>Units attack in order: first the frontline from left to right, then the backline. After the last
                        unit it starts again from the first.</li>
                    <li>An attack always targets a random unit in the enemy frontline. Only when the whole frontline is
                        defeated can the backline be attacked.</li>
                    <li>Only the defending unit loses health, the attacker does not.</li>
                    <li>After a battle all your units are back at full health.</li>
                </ul>

            <h2>Winning and losing</h2>
                <ul>
                    <li>Win a battle and you get gold for the next round in the shop.</li>
                    <li>Defeat all 20 waves to win the game.</li>
                    <li>When your whole army is defeated you lose. You can restart with the same factions, or reset and
                        choose new ones.</li>
                    <li>Clicking "Hold the line" at the top of the screen brings you back to the start and resets all progress.</li>
                    <li>Having fun is encouraged, but at your own discretion, of course.</li>
                </ul>

                <p>Enjoy my game!</p>
                <p>*Click anywhere to close this window*</p>
        </div>
    )
}
