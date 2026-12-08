import { ActionRowBuilder, MessageFlags } from "discord.js";
import { blackJackGamePhasesComponent, updateBlackJackComponent } from "../../../../../components/game-components/blackjack_component.js";
import { getProfileByUserAndServerID } from "../../../../../../data/db-commands/player_profile_db_commands.js";
import { addBlackJackGameToDB, checkForExistingBlackJackGame, updateBlackJackDeckAfterDealingCards, updateDealerBlackJackCards, updatePlayerBlackJackCards } from "../../../../../../data/db-commands/games-db/blackjack_commands.js";
import { calculateHandScore, checkBlackJackWinConditions, createAndShuffleDeck, dealCards, formatAndDisplayHand } from "../../../../../../data/game-controllers/blackjack.js";
import { createDoubleDownButton, createHitButton, createPlayBJAgainButton, createStandButton } from "../../../../../../helpers/games-helpers/blackjack/blackjack_buttons.js";

export default {
    customId: 'set_bet_amount_button:', 
    type: 'button',
    async execute(interaction) {
        const userId = interaction.user.id;
        const serverId = interaction.guild.id;
        const betAmount = interaction.customId.split(':')[1];

        const playerProfile = getProfileByUserAndServerID(userId, serverId);
        const deck = createAndShuffleDeck();

        try {

            addBlackJackGameToDB(userId, playerProfile.id, betAmount, deck);

            const currentGame = checkForExistingBlackJackGame(userId, playerProfile.id);

            const playerHand = dealCards(deck, 2);
            const dealerHand = dealCards(deck, 2);

            updatePlayerBlackJackCards(currentGame.id, userId, playerProfile.id, playerHand);
            updateDealerBlackJackCards(currentGame.id, userId, playerProfile.id, dealerHand);
            updateBlackJackDeckAfterDealingCards(currentGame.id, userId, playerProfile.id, deck);

            const formattedPlayerHand = formatAndDisplayHand(playerHand);
            const formattedDealerHand = formatAndDisplayHand(dealerHand, true);

            const playerScore = calculateHandScore(playerHand);
            const dealerScore = calculateHandScore(dealerHand);
            const winCon = checkBlackJackWinConditions(playerScore, dealerScore);

            // IF DEALER WINS //
            if (winCon === 2){
                const component = blackJackGamePhasesComponent(playerProfile.id, winCon, formattedPlayerHand, formattedDealerHand);

                const row = new ActionRowBuilder()
                    .addComponents(createPlayBJAgainButton());
                
                component.addActionRowComponents(row);

                return await interaction.update({
                    components: [component],
                    flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                });
            } 

            if (winCon === 1 || winCon === 3){
                while (dealerScore < 21){
                    const newCard = dealCards(deck, 1);
                    updateBlackJackDeckAfterDealingCards(currentGame.id, userId, playerProfile.id, deck);

                    dealerHand.push(newCard[0]);

                    const updatedDealerHand = formatAndDisplayHand(dealerHand);

                    const component = blackJackGamePhasesComponent(playerProfile.id, 0, formattedPlayerHand, updatedDealerHand);

                    checkBlackJackWinConditions((playerScore, dealerScore));

                    await interaction.update({
                        components: [component],
                        flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                    });

                }
            }

            const component = blackJackGamePhasesComponent(playerProfile.id, 0, formattedPlayerHand, formattedDealerHand, currentGame.current_bet_amount);

            const row = new ActionRowBuilder()
                .addComponents(createHitButton(), createStandButton(), createDoubleDownButton());
            
            component.addActionRowComponents(row);

            await interaction.update({
                components: [component],
                flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
            });

        } catch (err) {
            console.error('Error:', err);
            await interaction.reply({
                content: '❌ Something went wrong. Please wait a moment and try again!',
                flags: MessageFlags.Ephemeral
            });
        }
    }
};