import { ActionRowBuilder, MessageFlags } from "discord.js";
import { getActiveQuestsInServer } from "../../../../../../data/db-commands/games-db/quests_commands.js";
import { getProfileByUserAndServerID } from "../../../../../../data/db-commands/player_profile_db_commands.js";
import { createQuestBoardComponent } from "../../../../../components/adventurer-guild/quest_board_comp.js";
import { createAddQuestButton } from "../../../../../../helpers/games-helpers/quests/quests_buttons.js";


export default {
    customId: 'quest_board', 
    type: 'button',
    async execute(interaction) {
        const userId = interaction.user.id;
        const serverId = interaction.guild.id;

        const playerProfile = getProfileByUserAndServerID(userId, serverId);

        const questList = getActiveQuestsInServer(serverId, playerProfile.id);

        try {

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