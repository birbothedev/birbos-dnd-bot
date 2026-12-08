import { ActionRowBuilder, MessageFlags } from "discord.js";
import { calculateHandScore, deterimineDealerOutcome, formatAndDisplayHand } from "../../../../../../data/game-controllers/blackjack.js"
import { checkForExistingBlackJackGame } from "../../../../../../data/db-commands/games-db/blackjack_commands.js";
import { blackJackGamePhasesComponent } from "../../../../../components/game-components/blackjack_component.js";
import { createDoubleDownButton, createHitButton, createStandButton } from "../../../../../../helpers/games-helpers/blackjack/blackjack_buttons.js";
import { getProfileByUserAndServerID } from "../../../../../../data/db-commands/player_profile_db_commands.js";

export default {
    customId: 'continue_current_game:', 
    type: 'button',
    async execute(interaction) {
        const userId = interaction.user.id;
        const serverId = interaction.guild.id;

        const playerProfile = getProfileByUserAndServerID(userId, serverId);
        const currentGame = checkForExistingBlackJackGame(userId, playerProfile.id);
        const deck = JSON.parse(currentGame.shuffled_deck);

        const playerHand = JSON.parse(currentGame.player_cards);
        const dealerHand = JSON.parse(currentGame.dealer_cards);

        const playerScore = calculateHandScore(playerHand);
        const dealerScore = calculateHandScore(dealerHand);

        const formattedPlayerCards = formatAndDisplayHand(playerHand);
        const formattedDealerHand = formatAndDisplayHand(dealerHand, true);

        try {

            if (playerScore >= 21){
                return await deterimineDealerOutcome(interaction, userId, serverId, dealerScore, playerScore, playerProfile);
            }

            const component = blackJackGamePhasesComponent(playerProfile.id, 0, formattedPlayerCards, formattedDealerHand);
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