import { MessageFlags, TextDisplayBuilder } from "discord.js";
import { createSessionRegistrationComponent } from "../../../components/session-components/session_registration.js";
import { getActiveCharactersByUserID } from "../../../../../data/db-commands/adventurer-kit/character_db_commands.js";
import { getCampaignByCampaignID } from "../../../../../data/db-commands/campaign-manager/campaign_db_commands.js";
import { getCurrentSignUpByUserID, getSessionBySessionId } from "../../../../../data/db-commands/campaign-manager/sessions_db_commands.js";

export default {
    customId: 'session_signup_button:', 
    type: 'button',
    async execute(interaction) {
        const userId = interaction.user.id;
        const campaignId = interaction.customId.split(`:`)[1];
        const date = interaction.customId.split(`:`)[2];
        const sessionId = interaction.customId.split(`:`)[3];

        const date_formatted = `<t:${date}:F>`

        await interaction.deferReply({ flags: [MessageFlags.Ephemeral] });

        try {
            const session = getSessionBySessionId(sessionId);
            const allowedRoleId = session.allowed_role_id_text;

            const charactersList = getActiveCharactersByUserID(userId, 1);
            const campaign = getCampaignByCampaignID(campaignId);

            const findCurrentSignup = getCurrentSignUpByUserID(userId, sessionId, date);

            if (!interaction.member.roles.cache.has(allowedRoleId)){
                return await interaction.editReply({
                    components: [
                        new TextDisplayBuilder()
                            .setContent('❌ You do not have permission to sign up for this session. Check with your DM to make sure you have the correct roles!')
                    ],
                    flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                });
            }

            if (findCurrentSignup.length >= 1){
                return await interaction.editReply({
                    components: [
                        new TextDisplayBuilder()
                            .setContent('❌ You are already signed up for this session! Cancel and re-register to change characters.')
                    ],
                    flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                });
            } 

            if (charactersList.length < 1){
                return await interaction.editReply({
                    components: [
                        new TextDisplayBuilder()
                            .setContent('❌ Please add a active character before attempting to sign up for this session!')
                    ],
                    flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                });
            }

            const component = createSessionRegistrationComponent(false, campaign.name, date_formatted, charactersList, date, sessionId, campaignId);

            await interaction.editReply({
                components: [component],
                flags: [MessageFlags.IsComponentsV2]
            });

            
        } catch (err) {
            console.error('Error:', err);
            await interaction.editReply({
                content: '❌ Something went wrong. Please wait a moment and try again!',
                flags: MessageFlags.Ephemeral
            });
        }
    }
};