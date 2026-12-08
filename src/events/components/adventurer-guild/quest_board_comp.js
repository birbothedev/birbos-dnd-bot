import { ButtonBuilder, ButtonStyle, ContainerBuilder, SeparatorBuilder, SeparatorSpacingSize, TextDisplayBuilder, SectionBuilder } from "discord.js";

export function createQuestBoardComponent(questList){
    const questBoardComponent = new ContainerBuilder()
        .addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(`## 📜 Quest Board\n\n` +
                    `Welcome! Choose an option below.`)
        )
        .addSeparatorComponents(
            new SeparatorBuilder()
                .setSpacing(SeparatorSpacingSize.Small)
            .setDivider(true)
        )
    
    questBoardComponent.addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
            `**Note: **A maximum of 13 quests may be displayed at any time. They are filtered to only show quests you have not accepted.`
        )
    )

    questBoardComponent.addSeparatorComponents(
        new SeparatorBuilder()
    );
    
    if (questList.length < 1){
        questBoardComponent.addTextDisplayComponents(
            new TextDisplayBuilder().setContent(
                `**❌ No Active Quests**\nYou have either accepted all available quests, or there are none currently. Please add a Quest below to see it displayed here.`
            )
        )

        questBoardComponent.addSeparatorComponents(
            new SeparatorBuilder()
        );

        return questBoardComponent;
    }

    for (const quest of questList){
        questBoardComponent.addSectionComponents(
            new SectionBuilder()
                .addTextDisplayComponents(
                    new TextDisplayBuilder().setContent(
                    `**${quest.quest_name}**\n${quest.quest_description}`
                    )
                )
                .setButtonAccessory(
                    new ButtonBuilder()
                        .setCustomId(`accept_quest:${quest.id}`)
                        .setLabel('Accept')
                        .setStyle(ButtonStyle.Secondary)
                )
        );

        questBoardComponent.addSeparatorComponents(
            new SeparatorBuilder()
        );
    }

    return questBoardComponent;
}