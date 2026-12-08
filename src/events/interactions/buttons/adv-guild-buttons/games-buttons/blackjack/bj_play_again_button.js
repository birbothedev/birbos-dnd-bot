import { ActionRowBuilder, MessageFlags } from "discord.js";
import { getProfileByUserAndServerID } from "../../../../../../data/db-commands/player_profile_db_commands.js";
import { checkForExistingBlackJackGame } from "../../../../../../data/db-commands/games-db/blackjack_commands.js";
import { createBlackJackComponent, updateBlackJackComponent } from "../../../../../components/game-components/blackjack_component.js";
import { createInitialBetButton } from "../../../../../../helpers/games-helpers/blackjack/blackjack_buttons.js";


export default {
    customId: 'bj_play_again_button', 
    type: 'button',
    async execute(interaction) {
        const userId = interaction.user.id;
        const serverId = interaction.guild.id;

        const playerProfile = getProfileByUserAndServerID(userId, serverId);
        const currentGame = checkForExistingBlackJackGame(userId, playerProfile.id);

        try {

            if (currentGame){
                const component = updateBlackJackComponent(true, playerProfile.id);

                return await interaction.update({
                    components: [component],
                    flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                });
            }

            const component = createBlackJackComponent();
            const row = new ActionRowBuilder()
                .addComponents(createInitialBetButton());
            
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