import { ModalBuilder, LabelBuilder, CheckboxGroupBuilder, CheckboxGroupOptionBuilder, TextDisplayBuilder } from "discord.js";

export function createManageStatusModal(id, name, isActive, isCharacter, setActivityInt){
    const createManageStatusCharacter = new ModalBuilder()
        .setCustomId(`manage_status_modal:${id}:${isCharacter}:${setActivityInt}`)
        .setTitle('⇄ Manage Status');
    
    const nameText = new TextDisplayBuilder()
        .setContent(`${name}`);
    
    let labelText = ""
    
    if (isActive){
        labelText = `Change from active to inactive?`
    } else {
        labelText = `Change from inactive back to active?`
    }

    const selecteStatus = new CheckboxGroupBuilder()
        .setCustomId(`change_status_confirmation`)
        .addOptions(
            new CheckboxGroupOptionBuilder().setLabel('Confirm').setValue('confirm')
        );

    const selecteStatusLabel = new LabelBuilder()
        .setLabel(`${labelText}`)
        .setDescription(`⚠️This action can be undone in the character edit screen by selecting 'Manage Status'.`)
        .setCheckboxGroupComponent(selecteStatus);
    
    createManageStatusCharacter.addTextDisplayComponents(nameText);

    createManageStatusCharacter.addLabelComponents(selecteStatusLabel);

    return createManageStatusCharacter;
}