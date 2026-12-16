import { MessageFlags, TextDisplayBuilder } from "discord.js";
import { getActiveCharactersByUserID, getCharactersByUserID } from "../../../../../data/db-commands/adventurer-kit/character_db_commands.js";
import { getCurrentSignUpByUserID, getSessionBySessionId, removeSessionSignUpFromDB } from "../../../../../data/db-commands/campaign-manager/sessions_db_commands.js";
import { updateSessionSchedulerComponent } from "../../../helpers/misc_helper_functions.js";

export default {
    customId: 'session_cancel_button:', 
    type: 'button',
    async execute(interaction) {
        const userId = interaction.user.id;
        const campaignId = interaction.customId.split(`:`)[1];
        const date = interaction.customId.split(`:`)[2];
        const sessionId = interaction.customId.split(':')[3];

        await interaction.deferReply({ flags: [MessageFlags.Ephemeral] });

        try {
            const charactersList = getActiveCharactersByUserID(userId, 1);
            const session = getSessionBySessionId(sessionId);
            const findCurrentSignup = getCurrentSignUpByUserID(userId, sessionId, date);

            if (findCurrentSignup.length <= 0){
                return await interaction.editReply({
                    components: [
                        new TextDisplayBuilder()
                            .setContent('❌ You are not signed up for this session.')
                    ],
                    flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                });
            } 

            if (charactersList.length < 1){
                return await interaction.editReply({
                    components: [
                        new TextDisplayBuilder()
                            .setContent('❌ Please add a character before attempting to cancel your attendance for this session!')
                    ],
                    flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                });
            } 

            const characterId = findCurrentSignup[0].attending_character_id;
            const characters = getCharactersByUserID(userId);
            const character = characters.find(
                char => char.id === characterId
            );

            if (!character) {
                return await interaction.editReply({
                    components: [
                        new TextDisplayBuilder()
                            .setContent('❌ Character not found in database.')
                    ],
                    flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                });
            }

            const removed = removeSessionSignUpFromDB(sessionId, date, userId);

            const confirmationMessage = removed >= 1
            ? `You have canceled **${character.character_name}'s** attendance!`
            : `❌ There was an issue attempting to remove the signup.`;

            const channel = await interaction.client.channels.fetch(session.scheduler_message_channel_id_text);
            const message = await channel.messages.fetch(session.scheduler_message_id_text);

            const updateContainer = updateSessionSchedulerComponent(sessionId, campaignId, date);

            await message.edit({
                components: [updateContainer],
                flags: [MessageFlags.IsComponentsV2]
            });

            await interaction.editReply({
                components: [
                    new TextDisplayBuilder()
                        .setContent(confirmationMessage)
                ],
                flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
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