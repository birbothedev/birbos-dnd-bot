import { ActionRowBuilder, MessageFlags } from "discord.js";
import { createAddQuestButton } from "../../../helpers/quests_buttons.js";
import { addAcceptedQuestToPlayerProfile, getActiveQuestsInServer } from "../../../../../data/db-commands/games-db/quests_commands.js";
import { getProfileByUserAndServerID } from "../../../../../data/db-commands/adventurer-guild/player_profile_db_commands.js";
import { createQuestBoardComponent } from "../../../components/quest-components/quest_board_comp.js"


export default {
    customId: 'accept_quest:', 
    type: 'button',
    async execute(interaction) {
        const userId = interaction.user.id;
        const serverId = interaction.guild.id;
        const questId = interaction.customId.split(':')[1];

        const playerProfile = getProfileByUserAndServerID(userId, serverId);


        try {

            addAcceptedQuestToPlayerProfile(questId, playerProfile.id);
            const questList = getActiveQuestsInServer(serverId, playerProfile.id);

            const component = createQuestBoardComponent(questList);
            const row = new ActionRowBuilder()
                .addComponents(createAddQuestButton());
            
            component.addActionRowComponents(row);

            await interaction.update({
                components: [component],
                flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
            });
        } catch (err) {
            console.error('Error:', err);
            await interaction.reply({
                content: '❌ Something went wrong. Please wait a moment and try again!',
                flags: MessageFlags.Ephemeral
            });
        }
    }
};