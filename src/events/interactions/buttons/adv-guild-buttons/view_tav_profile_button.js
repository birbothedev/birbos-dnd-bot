import { MessageFlags } from "discord.js";
import { getProfileByUserAndServerID } from "../../../../data/db-commands/player_profile_db_commands.js";
import { createPlayerProfileComponent } from "../../../components/adventurer-guild/player_profile_comp.js";

export default {
    customId: 'tavern_profile_view', 
    type: 'button',
    async execute(interaction) {
        const userId = interaction.user.id;
        const serverId = interaction.guild.id;
        
        const profile = getProfileByUserAndServerID(userId, serverId);

        const component = createPlayerProfileComponent(profile.id, profile.player_display_name, profile.player_level, profile.player_bio_description, profile.gold_count, profile.xp_count, "items list", profile.games_won_count, profile.quests_completed_count, profile.duels_won_count);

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