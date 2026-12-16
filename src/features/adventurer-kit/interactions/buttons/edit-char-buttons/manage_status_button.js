import { TextDisplayBuilder } from "discord.js";
import { createManageStatusModal } from "../../../modals/ManageStatusModal.js";
import { getCharacterByCharacterID } from "../../../../../data/db-commands/adventurer-kit/character_db_commands.js";
import { getCampaignByCampaignID } from "../../../../../data/db-commands/campaign-manager/campaign_db_commands.js";

export default {
    customId: 'change_activity_status:', 
    type: 'button',
    async execute(interaction) {
        const id = interaction.customId.split(':')[1];
        const userId = interaction.user.id;

        try {
            const foundCharacter = getCharacterByCharacterID(id, userId);
            const isCharacter = Boolean(foundCharacter);
            let actInt = 0;
            if (foundCharacter.is_active === 1){
                actInt = 0;
            } else {
                actInt = 1;
            }

            if (isCharacter){
                return await interaction.showModal(createManageStatusModal(id, foundCharacter.character_name, foundCharacter.is_active, isCharacter, actInt));
            } 

            const foundCampaign = getCampaignByCampaignID(id);

            await interaction.showModal(createManageStatusModal(id, foundCampaign.name, foundCampaign.is_active, isCharacter));

        } catch (err) {
            console.error('Error:', err);
            await interaction.update({
                components: [
                    new TextDisplayBuilder()
                        .setContent('❌ Something went wrong. Please wait a moment and try again!')
                ]
            });
        }
    }
};