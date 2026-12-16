import { ModalBuilder, TextInputBuilder, TextInputStyle, LabelBuilder } from "discord.js";

export function createAddQuestModal(){
    const addQuestModal = new ModalBuilder()
        .setCustomId(`add_quest_modal`)
        .setTitle('Add Quest');
    
    // character name input field
    const questDisplayerName = new TextInputBuilder()
        .setCustomId('quest_name_input')
        .setStyle(TextInputStyle.Short)
        .setPlaceholder(`A Cool Quest Name`)
        .setMaxLength(60)
        .setMinLength(1)
        .setRequired(true);
    const questDisplayerNameLabel = new LabelBuilder()
        .setLabel("Add the Quest Name")
        .setTextInputComponent(questDisplayerName);

    // character background input field
    const descInput = new TextInputBuilder()
        .setCustomId('quest_description_input')
        .setStyle(TextInputStyle.Paragraph)
        .setPlaceholder(`Roll 3 Nat 20s in a single session!`)
        .setMaxLength(150)
        .setMinLength(1)
        .setRequired(true);
    const descInputLabel = new LabelBuilder()
        .setLabel("Add a Quest Description")
        .setDescription(`Add a short description of the quest to be displayed on the quest board.`)
        .setTextInputComponent(descInput);

    const difficultyInput = new LabelBuilder()
        .setLabel("Quest Difficulty")
        .setDescription(`Choose the Quest Reward.`)
        .setRadioGroupComponent(radioGroup =>
            radioGroup
                .setCustomId('quest_difficulty_selection')
                .setRequired(true)
                .addOptions([
                    {
                        label: 'Easy',
                        value: 'easy',
                        description: 'Reward: 5xp & 10gp'
                    },
                    {
                        label: 'Medium',
                        value: 'medium',
                        description: 'Reward: 10xp & 20gp'
                    },
                    {
                        label: 'Hard',
                        value: 'hard',
                        description: 'Reward: 15xp & 30gp'
                    }
                ])
        );

    addQuestModal.addLabelComponents(questDisplayerNameLabel, descInputLabel, difficultyInput);

    return addQuestModal;
}