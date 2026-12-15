import { MessageFlags, ActionRowBuilder, TextDisplayBuilder } from "discord.js";
import { getActivePlayerQuests, getServerQuestByQuestId } from "../../../../../data/db-commands/games-db/quests_commands.js";
import { createViewPlayerQuestComponent } from "../../../../components/adventurer-guild/profile-comps/view_quest_comp.js";
import { createCompleteQuestButton, createUnacceptQuestButton } from "../../../../../helpers/games-helpers/quests/quests_buttons.js";

export default {
    customId: 'quest_list_dropdown:', 
    async execute(interaction) {
        const userId = interaction.user.id;
        const profileId = interaction.customId.split(':')[1];
        const serverId = interaction.guild.id;
        const questSelected = interaction.values[0];

            try {      
                // look up characters in db
                const activeQuests = getActivePlayerQuests(profileId);

                const selectedQuest = activeQuests.find(
                    q => q.quest_id === Number(questSelected)
                );

                // if no matching character found
                if (!selectedQuest) {
                    return await interaction.update({
                        components: [
                            new TextDisplayBuilder()
                                .setContent(`❌ Quest not found.`)
                        ],
                        flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                    });
                }

                const quest = getServerQuestByQuestId(serverId, questSelected);

                const component = createViewPlayerQuestComponent(quest);

                const row = new ActionRowBuilder()
                    .addComponents(createCompleteQuestButton(quest.id), createUnacceptQuestButton(quest.id));

                component.addActionRowComponents(row);

                await interaction.update({
                    components: [component],
                    flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                });
                
            } catch (error) {
                console.error("Modal submit error: ", error);
                await interaction.reply({
                    content: '❌ Something went wrong. Please wait a moment and try again!',
                    flags: MessageFlags.Ephemeral
                });
            }
    }
};