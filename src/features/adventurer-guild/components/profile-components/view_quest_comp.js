import { ContainerBuilder, SeparatorBuilder, SeparatorSpacingSize, TextDisplayBuilder } from "discord.js";

export function createViewPlayerQuestComponent(quest){
    const viewPlayerQuestComponent = new ContainerBuilder()
        .addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(`## ◆ QUEST ◆\n\n`)
        )
        .addSeparatorComponents(
            new SeparatorBuilder()
                .setSpacing(SeparatorSpacingSize.Small)
            .setDivider(true)
        )

    viewPlayerQuestComponent.addSeparatorComponents(
        new SeparatorBuilder()
    );

    viewPlayerQuestComponent.addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
            `### ${quest.quest_name}\n\n` +
            `${quest.quest_description}\n` +
            `### Reward\n` +
            `**${quest.gold_reward} gp** / **${quest.xp_reward} xp**` 
        )
    )

    viewPlayerQuestComponent.addSeparatorComponents(
        new SeparatorBuilder()
    );

    viewPlayerQuestComponent.addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
            `**Note:** Unaccepting a quest from your profile will remove it from your list. To see it again in the future, it will have to be accepted again from the Quest Board but may be buried under newer quests.`
        )
    )

    return viewPlayerQuestComponent;
}