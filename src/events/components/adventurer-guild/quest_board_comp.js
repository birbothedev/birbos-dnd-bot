import { ButtonBuilder, ButtonStyle, ContainerBuilder, SeparatorBuilder, SeparatorSpacingSize, TextDisplayBuilder, SectionBuilder, ActionRowBuilder } from "discord.js";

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
            `**Note: **A maximum of **6 quests** may be displayed at any time. They are filtered to only show quests you have not yet accepted. **To view older quests, accept or delete newer ones.**`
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
        questBoardComponent.addTextDisplayComponents(
            new TextDisplayBuilder().setContent(
            `**${quest.quest_name}** / **${quest.gold_reward} gp** / **${quest.xp_reward} xp**\n${quest.quest_description}`
            )
        );

        questBoardComponent.addActionRowComponents(
            new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setCustomId(`accept_quest:${quest.id}`)
                    .setLabel('Accept')
                    .setStyle(ButtonStyle.Success),
                new ButtonBuilder()
                    .setCustomId(`delete_quest:${quest.id}`)
                    .setLabel('Delete')
                    .setStyle(ButtonStyle.Danger)
            )
        );

        questBoardComponent.addSeparatorComponents(
            new SeparatorBuilder()
        );
    }

    return questBoardComponent;
}