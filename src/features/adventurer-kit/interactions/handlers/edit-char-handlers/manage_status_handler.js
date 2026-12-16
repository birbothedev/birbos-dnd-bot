import { TextDisplayBuilder } from "discord.js";
import { changeCharacterActivityStatus } from "../../../../../data/db-commands/adventurer-kit/character_db_commands.js";
import { changeCampaignActivityStatus } from "../../../../../data/db-commands/campaign-manager/campaign_db_commands.js";

export default {
    customId: 'manage_status_modal:', 
    type: 'modal',
    async execute(interaction) {
        const id = interaction.customId.split(':')[1];
        const isCharacter = interaction.customId.split(':')[2];
        const activityStatusInt = interaction.customId.split(':')[3];
        const userId = interaction.user.id;
        const confirmationInput = interaction.fields.getCheckboxGroup('change_status_confirmation')[0];

            try {      

                if (isCharacter && confirmationInput === 'confirm'){
                    changeCharacterActivityStatus(id, userId, activityStatusInt);
                }

                if (!isCharacter && confirmationInput === 'confirm'){
                    changeCampaignActivityStatus(id, userId, activityStatusInt);
                }

                const confirmationMessage = `✅ Successfully changed the activity status!`

                await interaction.update({
                    components: [
                        new TextDisplayBuilder()
                            .setContent(confirmationMessage)
                    ]
                });
                
            } catch (error) {
                console.error("Modal submit error: ", error);

                await interaction.update({
                    components: [
                        new TextDisplayBuilder()
                            .setContent('❌ Something went wrong. Please wait a moment and try again!')
                    ]
                });
            }
    }
};