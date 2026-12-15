import { ActionRowBuilder, TextDisplayBuilder, MessageFlags } from "discord.js";
import { getProfileByUserAndServerID } from "../../../../data/db-commands/player_profile_db_commands.js";
import { addActiveQuestToDB, getActiveQuestsInServer } from "../../../../data/db-commands/games-db/quests_commands.js";
import { createQuestBoardComponent } from "../../../components/adventurer-guild/quest_board_comp.js";
import { createAddQuestButton } from "../../../../helpers/games-helpers/quests/quests_buttons.js";

export default {
    customId: 'add_quest_modal', 
    type: 'modal',
    async execute(interaction) {
        const userId = interaction.user.id;
        const questDisplayName = interaction.fields.getTextInputValue('quest_name_input');
        const descInput = interaction.fields.getTextInputValue('quest_description_input');
        const serverId = interaction.guild.id;
        const difficultyInput = interaction.fields.getRadioGroup('quest_difficulty_selection');

            try {      

                let xpReward = 0;
                let goldReward = 0;

                switch(difficultyInput){
                    case "easy":
                        xpReward = 5;
                        goldReward = 10;
                        break;
                    case "medium":
                        xpReward = 10;
                        goldReward = 20;
                        break;
                    case "hard":
                        xpReward = 15;
                        goldReward = 30;
                        break;
                }

                addActiveQuestToDB(userId, serverId, xpReward, goldReward, questDisplayName, descInput);

                const playerProfile = getProfileByUserAndServerID(userId, serverId);
                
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