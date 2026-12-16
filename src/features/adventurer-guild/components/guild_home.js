import { ButtonBuilder, ButtonStyle, ContainerBuilder, SeparatorBuilder, SeparatorSpacingSize, TextDisplayBuilder, SectionBuilder } from "discord.js";

export function createGuildHomeComponent(playerExists){
    const guildHomeComponent = new ContainerBuilder()
        .addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(`## 🍻 Adventurer's Guild\n\n` +
                    `Welcome! Choose an option below.`)
        )
        .addSeparatorComponents(
            new SeparatorBuilder()
                .setSpacing(SeparatorSpacingSize.Small)
            .setDivider(true)
        )
    
    if (!playerExists){
        guildHomeComponent.addSectionComponents(
            new SectionBuilder()
                .addTextDisplayComponents(
                    new TextDisplayBuilder().setContent(
                        `**👤 Create Tavern Profile**\nCreate your player profile for this server.`
                    )
                )
                .setButtonAccessory(
                    new ButtonBuilder()
                        .setCustomId(`tavern_profile_create`)
                        .setLabel('Create')
                        .setStyle(ButtonStyle.Primary)
                )
        );

        guildHomeComponent.addSeparatorComponents(
            new SeparatorBuilder()
        );

        return guildHomeComponent;
    }

    guildHomeComponent.addSectionComponents(
            new SectionBuilder()
                .addTextDisplayComponents(
                    new TextDisplayBuilder().setContent(
                        `**👤 View Tavern Profile**\nView or Edit your player profile for this server.`
                    )
                )
                .setButtonAccessory(
                    new ButtonBuilder()
                        .setCustomId(`tavern_profile_view`)
                        .setLabel('View')
                        .setStyle(ButtonStyle.Secondary)
                )
        );

        guildHomeComponent.addSeparatorComponents(
            new SeparatorBuilder()
        );

    guildHomeComponent.addSectionComponents(
        new SectionBuilder()
            .addTextDisplayComponents(
                new TextDisplayBuilder().setContent(
                    `**💰 Browse Shop**\nBrowse item rewards or simply enjoy an ale.`
                )
            )
            .setButtonAccessory(
                new ButtonBuilder()
                    .setCustomId(`item_shop`)
                    .setLabel('Visit')
                    .setStyle(ButtonStyle.Primary)
            )
    );

    guildHomeComponent.addSeparatorComponents(
        new SeparatorBuilder()
    );

    guildHomeComponent.addSectionComponents(
        new SectionBuilder()
            .addTextDisplayComponents(
                new TextDisplayBuilder().setContent(
                    `**📜 Quest Board**\nView all currently active challenges and accept quests.`
                )
            )
            .setButtonAccessory(
                new ButtonBuilder()
                    .setCustomId(`quest_board`)
                    .setLabel('View')
                    .setStyle(ButtonStyle.Primary)
            )
    );

    guildHomeComponent.addSeparatorComponents(
        new SeparatorBuilder()
    );

    guildHomeComponent.addSectionComponents(
        new SectionBuilder()
            .addTextDisplayComponents(
                new TextDisplayBuilder().setContent(
                    `**⚔️ Dueling Arena**\nEarn gold by facing off against monsters or other adventurer's in 1v1 duels.`
                )
            )
            .setButtonAccessory(
                new ButtonBuilder()
                    .setCustomId(`dueling_arena`)
                    .setLabel('Visit')
                    .setStyle(ButtonStyle.Danger)
            )
    );

    guildHomeComponent.addSeparatorComponents(
        new SeparatorBuilder()
    );

    guildHomeComponent.addSectionComponents(
        new SectionBuilder()
            .addTextDisplayComponents(
                new TextDisplayBuilder().setContent(
                    `**🎯 Tavern Games**\nTest your skils and earn gold in the games hall. Black Jack, Dice Rolling, and more!`
                )
            )
            .setButtonAccessory(
                new ButtonBuilder()
                    .setCustomId(`tavern_games`)
                    .setLabel('Play')
                    .setStyle(ButtonStyle.Success)
            )
    );

    guildHomeComponent.addSeparatorComponents(
        new SeparatorBuilder()
    );

    guildHomeComponent.addSectionComponents(
        new SectionBuilder()
            .addTextDisplayComponents(
                new TextDisplayBuilder().setContent(
                    `**🏆 Hall of Heroes**\nSee where you rank amongst other adventurers in this server.`
                )
            )
            .setButtonAccessory(
                new ButtonBuilder()
                    .setCustomId(`hall_of_heroes`)
                    .setLabel('View')
                    .setStyle(ButtonStyle.Secondary)
            )
    );

    guildHomeComponent.addSeparatorComponents(
        new SeparatorBuilder()
    );
    

    return guildHomeComponent;
}