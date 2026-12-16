import { MessageFlags } from "discord.js";
import { createPlayerProfileComponent } from "../../../components/profile-components/player_profile_comp.js";
import { getProfileByUserAndServerID } from "../../../../../data/db-commands/adventurer-guild/player_profile_db_commands.js";

export default {
    customId: 'tavern_profile_view', 
    type: 'button',
    async execute(interaction) {
        const userId = interaction.user.id;
        const serverId = interaction.guild.id;
        
        const profile = getProfileByUserAndServerID(userId, serverId);

        const component = createPlayerProfileComponent(profile, serverId);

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