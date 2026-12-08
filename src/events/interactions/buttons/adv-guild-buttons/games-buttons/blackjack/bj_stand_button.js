import { MessageFlags } from "discord.js";
import { calculateHandScore, deterimineDealerOutcome } from "../../../../../../data/game-controllers/blackjack.js"
import { checkForExistingBlackJackGame } from "../../../../../../data/db-commands/games-db/blackjack_commands.js";
import { getProfileByUserAndServerID } from "../../../../../../data/db-commands/player_profile_db_commands.js";

export default {
    customId: 'bj_stand_button', 
    type: 'button',
    async execute(interaction) {
        const userId = interaction.user.id;
        const serverId = interaction.guild.id;

        const playerProfile = getProfileByUserAndServerID(userId, serverId);
        const currentGame = checkForExistingBlackJackGame(userId, playerProfile.id);

        const playerCards = JSON.parse(currentGame.player_cards);
        const dealerCards = JSON.parse(currentGame.dealer_cards);

        const playerScore = calculateHandScore(playerCards);
        const dealerScore = calculateHandScore(dealerCards);

        try {

            return await deterimineDealerOutcome(interaction, userId, serverId, dealerScore, playerScore, playerProfile);

        } catch (err) {
            console.error('Error:', err);
            await interaction.reply({
                content: '❌ Something went wrong. Please wait a moment and try again!',
                flags: MessageFlags.Ephemeral
            });
        }
    }
};