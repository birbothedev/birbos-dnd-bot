import { ActionRowBuilder, TextDisplayBuilder, MessageFlags } from "discord.js";
import { deleteQuestFrom_ALL_Profiles, deleteQuestFromProfile, deleteQuestFromServer, getActiveQuestsInServer } from "../../../../../data/db-commands/games-db/quests_commands.js";
import { getProfileByUserAndServerID } from "../../../../../data/db-commands/player_profile_db_commands.js";
import { createQuestBoardComponent } from "../../../../components/adventurer-guild/quest_board_comp.js";
import { createAddQuestButton } from "../../../../../helpers/games-helpers/quests/quests_buttons.js";
import { createPlayerProfileComponent } from "../../../../components/adventurer-guild/player_profile_comp.js";

export default {
    customId: 'delete_quest_modal:', 
    type: 'modal',
    async execute(interaction) {
        const userId = interaction.user.id;
        const questId = interaction.customId.split(':')[1];
        const isOnProfile = interaction.customId.split(':')[2];
        const serverId = interaction.guild.id;
        const deleteConfirmation = interaction.fields.getCheckboxGroup('delete_quest_confirmation')[0];

            try {      

                if (deleteConfirmation !== 'confirm'){
                    return await interaction.update({
                        components: [
                            new TextDisplayBuilder()
                                .setContent(`❌ You must select 'confirm' in order to delete a quest!`)
                        ],
                        flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                    });
                }

                const playerProfile = getProfileByUserAndServerID(userId, serverId);

                if (isOnProfile === '1'){
                    deleteQuestFromProfile(playerProfile.id, questId);

                    const component = createPlayerProfileComponent(playerProfile, serverId);

                    return await interaction.update({
                        components: [component],
                        flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                    });
                }

                deleteQuestFrom_ALL_Profiles(questId);
                deleteQuestFromServer(serverId, questId, userId);

                const questList = getActiveQuestsInServer(serverId, playerProfile.id);

                const component = createQuestBoardComponent(questList);
                const row = new ActionRowBuilder()
                    .addComponents(createAddQuestButton());
                
                component.addActionRowComponents(row);

                await interaction.update({
                    components: [component],
                    flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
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