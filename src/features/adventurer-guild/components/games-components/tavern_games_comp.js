import { ButtonBuilder, ButtonStyle, ContainerBuilder, SeparatorBuilder, SeparatorSpacingSize, TextDisplayBuilder, SectionBuilder } from "discord.js";

export function createTavernGamesComponent(){
    const guildHomeComponent = new ContainerBuilder()
        .addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(`## 🎲 Tavern Games\n\n` +
                    `Welcome! Choose an option below.`)
        )
        .addSeparatorComponents(
            new SeparatorBuilder()
                .setSpacing(SeparatorSpacingSize.Small)
            .setDivider(true)
        )

    guildHomeComponent.addSectionComponents(
            new SectionBuilder()
                .addTextDisplayComponents(
                    new TextDisplayBuilder().setContent(
                        `**🃏 Sober Dwarf BlackJack**\nPlay a game of standard BlackJack against a Dealer.`
                    )
                )
                .setButtonAccessory(
                    new ButtonBuilder()
                        .setCustomId(`play_blackjack_button`)
                        .setLabel('Play')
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
                        `**👤 Other Game Here**\nDescription of another game.`
                    )
                )
                .setButtonAccessory(
                    new ButtonBuilder()
                        .setCustomId(`othergame2`)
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
                        `**👤 Other Game Here**\nDescription of another game.`
                    )
                )
                .setButtonAccessory(
                    new ButtonBuilder()
                        .setCustomId(`othergame3`)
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
                        `**👤 Other Game Here**\nDescription of another game.`
                    )
                )
                .setButtonAccessory(
                    new ButtonBuilder()
                        .setCustomId(`othergame4`)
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
                        `**👤 Other Game Here**\nDescription of another game.`
                    )
                )
                .setButtonAccessory(
                    new ButtonBuilder()
                        .setCustomId(`othergame5`)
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
                        `**👤 Other Game Here**\nDescription of another game.`
                    )
                )
                .setButtonAccessory(
                    new ButtonBuilder()
                        .setCustomId(`othergame6`)
                        .setLabel('View')
                        .setStyle(ButtonStyle.Secondary)
                )
        );

    guildHomeComponent.addSeparatorComponents(
        new SeparatorBuilder()
    );
    

    return guildHomeComponent;
}