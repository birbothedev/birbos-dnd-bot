import { MessageFlags } from "discord.js";
import { createPlayerProfileModal } from "../../../modals/adv-guild-modals/CreateProfileModal.js";

export default {
    customId: 'tavern_profile_create', 
    type: 'button',
    async execute(interaction) {

        try {
            await interaction.showModal(createPlayerProfileModal());

        } catch (err) {
            console.error('Error:', err);
            await interaction.reply({
                content: '❌ Something went wrong. Please wait a moment and try again!',
                flags: MessageFlags.Ephemeral,
            });
        }
    }
};