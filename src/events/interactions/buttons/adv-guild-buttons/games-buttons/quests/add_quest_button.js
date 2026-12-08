import { MessageFlags } from "discord.js";
import { createAddQuestModal } from "../../../../../modals/adv-guild-modals/AddQuestModal.js";


export default {
    customId: 'add_quest', 
    type: 'button',
    async execute(interaction) {

        try {
            await interaction.showModal(createAddQuestModal());
        } catch (err) {
            console.error('Error:', err);
            await interaction.reply({
                content: '❌ Something went wrong. Please wait a moment and try again!',
                flags: MessageFlags.Ephemeral
            });
        }
    }
};