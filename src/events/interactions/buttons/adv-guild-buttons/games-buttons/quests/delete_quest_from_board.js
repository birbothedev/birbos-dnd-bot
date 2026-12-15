import { MessageFlags, TextDisplayBuilder } from "discord.js";
import { createAddQuestModal } from "../../../../../modals/adv-guild-modals/AddQuestModal.js";
import { getServerQuestByQuestId } from "../../../../../../data/db-commands/games-db/quests_commands.js";
import { createDeleteQuestFromBoardModal } from "../../../../../modals/adv-guild-modals/DeleteQuestConfirmationModal.js";


export default {
    customId: `delete_quest:`, 
    type: 'button',
    async execute(interaction) {
        const questId = interaction.customId.split(':')[1];
        const serverId = interaction.guild.id;
        const userId = interaction.user.id;

        const quest = getServerQuestByQuestId(serverId, questId);
        const questUserId = quest.user_id;

        if (userId != questUserId){
            const confirmationMessage = `❌ Only the person who added the quest may delete it from the board!`

            return await interaction.update({
                components: [
                    new TextDisplayBuilder()
                        .setContent(confirmationMessage)
                ]
            });
        }

        try {
            await interaction.showModal(createDeleteQuestFromBoardModal(questId, 0));
        } catch (err) {
            console.error('Error:', err);
            await interaction.reply({
                content: '❌ Something went wrong. Please wait a moment and try again!',
                flags: MessageFlags.Ephemeral
            });
        }
    }
};