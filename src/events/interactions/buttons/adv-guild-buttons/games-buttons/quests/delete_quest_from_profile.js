import { MessageFlags, TextDisplayBuilder } from "discord.js";
import { createAddQuestModal } from "../../../../../modals/adv-guild-modals/AddQuestModal.js";
import { getServerQuestByQuestId } from "../../../../../../data/db-commands/games-db/quests_commands.js";
import { createDeleteQuestFromBoardModal } from "../../../../../modals/adv-guild-modals/DeleteQuestConfirmationModal.js";


export default {
    customId: `delete_quest_from_profile:`, 
    type: 'button',
    async execute(interaction) {
        const questId = interaction.customId.split(':')[1];

        try {
            await interaction.showModal(createDeleteQuestFromBoardModal(questId, 1));
        } catch (err) {
            console.error('Error:', err);
            await interaction.reply({
                content: '❌ Something went wrong. Please wait a moment and try again!',
                flags: MessageFlags.Ephemeral
            });
        }
    }
};