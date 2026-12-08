import { ButtonBuilder, ButtonStyle, ContainerBuilder, SeparatorBuilder, SeparatorSpacingSize, TextDisplayBuilder, SectionBuilder, codeBlock } from "discord.js";

export function createBlackJackComponent(userId, profileId, gameStage, playerHand, dealerHand, bet){
    const blackjackComponent = new ContainerBuilder()
        .addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(`# ♠♥♦♣ SOBER DWARF BLACK JACK ♠♥♦♣\n\n` +
                    `Welcome! Choose an option below.`)
        )
        .addSeparatorComponents(
            new SeparatorBuilder()
                .setSpacing(SeparatorSpacingSize.Small)
            .setDivider(true)
        )
    
    blackjackComponent.addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
            `## 📜 Game Instructions\n` +
            `**Object of the Game**\n` +
            `To beat the dealer, getting as close to 21 without going over.\n`+
            `### Card Values/Scoring\n` +
            `Face Cards: 10 points\n`+
            `Ace: 1 or 11 points\n`+
            `Number Cards: Pip Value\n` +
            `### Setup\n` +
            `The player places an initial bet before cards are dealt. They then receive two cards face‑up. The dealer receives one card face‑up and one face‑down (the “hole” card).\n` +
            `### Player's Turn\n` +
            `**EVALUATE YOUR HAND:** Add your two card values together.\n`+
            `**CHOOSE YOUR ACTION:**\n`+
            `Hit: Take another card to add to your total\n`+
            `Stand/Stay: Keep your current total. End your turn.\n`+
            `Double Down: Double your bet, take one final card, then stand.\n`+
            `### Dealer's Turn\n` +
            `Dealer reveals the hole card. Dealer must hit until reaching 17 or higher. If the dealer busts (goes over 21), the player wins.\n` +
            `### PAYOUTS\n` +
            `Win: Paid 1:1.\n`+
            `Blackjack (Ace + 10‑value card): Paid 3:2.\n`+
            `Push (tie): Your bet is returned.\n`+
            `Lose: Dealer collects your bet.\n`
        )
    )

    return blackjackComponent;
}

export function updateBlackJackComponent(gameExists, playerProfileId){
    const blackjackComponent = new ContainerBuilder()
        .addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(`# ♠♥♦♣ SOBER DWARF BLACK JACK ♠♥♦♣\n\n` +
                    `Choose an option below.`)
        )
        .addSeparatorComponents(
            new SeparatorBuilder()
                .setSpacing(SeparatorSpacingSize.Small)
            .setDivider(true)
        )
    
    if (gameExists){
        blackjackComponent.addSectionComponents(
            new SectionBuilder()
                .addTextDisplayComponents(
                    new TextDisplayBuilder().setContent(
                        `**Game Already In Progress**\nSelect continue to finish the already in progress game before starting a new one.`
                    )
                )
                .setButtonAccessory(
                    new ButtonBuilder()
                        .setCustomId(`continue_current_game:${playerProfileId}`)
                        .setLabel('Continue')
                        .setStyle(ButtonStyle.Success)
                )
        );
    }
    return blackjackComponent;
}

export function blackJackGamePhasesComponent(playerProfileId, winCon, playerHand, dealerHand, playerBet){
    const blackjackComponent = new ContainerBuilder()
        .addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(`# ♠♥♦♣ SOBER DWARF BLACK JACK ♠♥♦♣\n\n` +
                    `Current bet: 💰**${playerBet}gp**.`)
        )
        .addSeparatorComponents(
            new SeparatorBuilder()
                .setSpacing(SeparatorSpacingSize.Small)
            .setDivider(true)
        )
    
        blackjackComponent.addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(`### DEALER HAND\n\n`)
        )
        blackjackComponent.addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(codeBlock(dealerHand))
        )
        blackjackComponent.addSeparatorComponents(
            new SeparatorBuilder()
        );
        blackjackComponent.addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(`### PLAYER HAND\n\n`)
        )
        blackjackComponent.addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(codeBlock(playerHand))
        )
        blackjackComponent.addSeparatorComponents(
            new SeparatorBuilder()
        );

    if (winCon === 3){
        blackjackComponent.addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(`### Its a tie! You have gained back your bet amount.`)
        )
        blackjackComponent.addSeparatorComponents(
            new SeparatorBuilder()
        );

        return blackjackComponent;
    }

    if (winCon === 1){
        blackjackComponent.addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(`### Player Wins! You have gained double your bet amount.`)
        )
        blackjackComponent.addSeparatorComponents(
            new SeparatorBuilder()
        );

        return blackjackComponent;
    }

    if (winCon === 2){
        blackjackComponent.addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(`### Dealer Wins! You have lost your bet amount.`)
        )
        blackjackComponent.addSeparatorComponents(
            new SeparatorBuilder()
        );

        return blackjackComponent;
    }
    
    return blackjackComponent;
}