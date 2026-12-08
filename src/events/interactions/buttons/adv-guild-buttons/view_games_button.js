import { MessageFlags } from "discord.js";
import { getProfileByUserAndServerID } from "../../../../data/db-commands/player_profile_db_commands.js";
import { createPlayerProfileComponent } from "../../../components/adventurer-guild/player_profile_comp.js";
import { createTavernGamesComponent } from "../../../components/adventurer-guild/tavern_games_comp.js";

export default {
    customId: 'tavern_games', 
    type: 'button',
    async execute(interaction) {
        const userId = interaction.user.id;
        const serverId = interaction.guild.id;
    

        const component = createTavernGamesComponent();

        try {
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