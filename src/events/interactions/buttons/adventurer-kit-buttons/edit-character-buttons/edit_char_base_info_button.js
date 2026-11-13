import { MessageFlags, TextDisplayBuilder } from "discord.js";
import { createEditBaseCharacterInfoModal } from "../../../../modals/character-edit-modals/EditBaseCharacterInfoModal.js";


export default {
    customId: 'character_information_edit:', 
    type: 'button',
    async execute(interaction) {
        const characterId = interaction.customId.split(':')[1];
        const userId = interaction.user.id;

        try {

            await interaction.showModal(createEditBaseCharacterInfoModal(characterId));

        } catch (err) {
            console.error('Error:', err);

            const message = '❌ Something went wrong. Please wait a moment and try again!';

            await interaction.update({
                    components: [
                        new TextDisplayBuilder()
                            .setContent(message)
                    ],
                    flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                });
        }
    }
};