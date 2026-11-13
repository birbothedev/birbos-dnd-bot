import { MessageFlags } from "discord.js";
import { createManageStatusModal } from "../../../modals/global-modals/ManageStatusModal.js";
import { getCharacterByCharacterID } from "../../../../data/db-commands/character_db_commands.js";

export default {
    customId: 'change_activity_status:', 
    type: 'button',
    async execute(interaction) {
        const id = interaction.customId.split(':')[1];
        const userId = interaction.user.id;

        console.log(id);
        console.log(userId);

        try {
            const isCharacter = getCharacterByCharacterID(id, userId);
            console.log(isCharacter);

            await interaction.showModal(createManageStatusModal(id));
        } catch (err) {
            console.error('Error:', err);
            await interaction.reply({
                content: '❌ Something went wrong. Please wait a moment and try again!',
                flags: MessageFlags.Ephemeral
            });
        }
    }
};