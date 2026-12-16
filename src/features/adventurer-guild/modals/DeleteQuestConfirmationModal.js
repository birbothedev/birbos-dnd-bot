import { ModalBuilder, LabelBuilder, CheckboxGroupBuilder, CheckboxGroupOptionBuilder } from "discord.js";

// 1 for on profile, 0 for on quest board
export function createDeleteQuestFromBoardModal(questId, isOnProfile){
    const createDeleteQuest = new ModalBuilder()
        .setCustomId(`delete_quest_modal:${questId}:${isOnProfile}`)
        .setTitle('❌ Delete Quest');


    const selectDelete = new CheckboxGroupBuilder()
        .setCustomId('delete_quest_confirmation')
        .addOptions(
            new CheckboxGroupOptionBuilder().setLabel('Confirm').setValue('confirm')
        );

    if (isOnProfile === 1){
        const selectDeleteLabel = new LabelBuilder()
        .setLabel('Are you sure?')
        .setDescription('⚠️ Warning: The quest must be reaccepted from the quest board and may be hard to find.')
        .setCheckboxGroupComponent(selectDelete);

        createDeleteQuest.addLabelComponents(selectDeleteLabel);

        return createDeleteQuest;
    }

    const selectDeleteLabel = new LabelBuilder()
        .setLabel('Are you sure?')
        .setDescription('⚠️Warning: This action is PERMANENT and will delete the quest from the board and all players.')
        .setCheckboxGroupComponent(selectDelete);

    createDeleteQuest.addLabelComponents(selectDeleteLabel);

    return createDeleteQuest;
}