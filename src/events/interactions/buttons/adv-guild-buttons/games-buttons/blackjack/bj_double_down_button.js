import { MessageFlags } from "discord.js";
import { calculateHandScore, dealCards, deterimineDealerOutcome } from "../../../../../../data/game-controllers/blackjack.js"
import { checkForExistingBlackJackGame, updateBlackJackDeckAfterDealingCards, updatePlayerBetAmount, updatePlayerBlackJackCards, } from "../../../../../../data/db-commands/games-db/blackjack_commands.js";
import { getProfileByUserAndServerID } from "../../../../../../data/db-commands/player_profile_db_commands.js";

export default {
    customId: 'bj_double_down_button', 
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

        const playerScore = calculateHandScore(playerCards);
        const dealerScore = calculateHandScore(dealerCards);

        try {

            const doubledBet = currentGame.current_bet_amount * 2;
            console.log("bet: ", doubledBet);

            updatePlayerBetAmount(currentGame.id, userId, playerProfile.id, doubledBet);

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