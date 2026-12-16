import { MessageFlags } from "discord.js";
import { createGuildHomeComponent } from "../../../adventurer-guild/components/guild_home.js";
import { checkForPlayerServerProfile } from "../../../campaign-manager/helpers/misc_helper_functions.js";

export default {
    customId: 'tavern_button', 
    type: 'button',
    async execute(interaction) {
        const userId = interaction.user.id;
        const serverId = interaction.guild.id;

        const playerExists = checkForPlayerServerProfile(userId, serverId);
        const component = createGuildHomeComponent(playerExists);

        try {
            await interaction.reply({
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