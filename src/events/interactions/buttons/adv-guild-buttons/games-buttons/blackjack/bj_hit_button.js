import { ActionRowBuilder, MessageFlags } from "discord.js";
import { calculateHandScore, dealCards, deterimineDealerOutcome, formatAndDisplayHand } from "../../../../../../data/game-controllers/blackjack.js"
import { checkForExistingBlackJackGame, updateBlackJackDeckAfterDealingCards, updatePlayerBlackJackCards, } from "../../../../../../data/db-commands/games-db/blackjack_commands.js";
import { getProfileByUserAndServerID } from "../../../../../../data/db-commands/player_profile_db_commands.js";
import { blackJackGamePhasesComponent } from "../../../../../components/game-components/blackjack_component.js";
import { createDoubleDownButton, createHitButton, createStandButton } from "../../../../../../helpers/games-helpers/blackjack/blackjack_buttons.js";

export default {
    customId: 'bj_hit_button', 
    type: 'button',
    async execute(interaction) {
        const userId = interaction.user.id;
        const serverId = interaction.guild.id;

        const playerProfile = getProfileByUserAndServerID(userId, serverId);
        const currentGame = checkForExistingBlackJackGame(userId, playerProfile.id);
        const deck = JSON.parse(currentGame.shuffled_deck);

        const playerCards = JSON.parse(currentGame.player_cards);
        const dealerCards = JSON.parse(currentGame.dealer_cards);

        const newCard = dealCards(deck, 1);
        updateBlackJackDeckAfterDealingCards(currentGame.id, userId, playerProfile.id, deck)

        playerCards.push(newCard[0]);
        updatePlayerBlackJackCards(currentGame.id, userId, playerProfile.id, playerCards);

        const formattedPlayerCards = formatAndDisplayHand(playerCards);
        const formattedDealerCards = formatAndDisplayHand(dealerCards, true);

        const playerScore = calculateHandScore(playerCards);
        const dealerScore = calculateHandScore(dealerCards);

        try {

            if (playerScore >= 21){
                return await deterimineDealerOutcome(interaction, userId, serverId, dealerScore, playerScore, playerProfile);
            }

            const component = blackJackGamePhasesComponent(playerProfile.id, 0, formattedPlayerCards, formattedDealerCards, currentGame.current_bet_amount);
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