
import fs from 'fs';
import path from 'path';
import { pathToFileURL, fileURLToPath } from 'url';

import { commands } from '../commands/commands.js';
import { Events, MessageFlags } from 'discord.js';
import { ALLOWED_ROLE_ID } from '../data/Globals.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const featuresPath = path.join(__dirname, '../features');

// FIXED: load all handlers once when this file is imported instead of every time
const buttonHandlersPromise = loadHandlers('buttons');
const modalHandlersPromise = loadHandlers('handlers');
const menuHandlersPromise = loadHandlers('menus');

export default {
    name: Events.InteractionCreate,

    async execute(interaction) {

        // Autocomplete
        if (interaction.isAutocomplete()) {
            const command = commands.find(
                cmd => cmd.data.name === interaction.commandName
            );

            if (command?.autocomplete) {
                return command.autocomplete(interaction);
            }
        }

        // Buttons
        if (interaction.isButton()) {
            const handlers = await buttonHandlersPromise;

            const handler = handlers.find(h =>
                interaction.customId.startsWith(h.customId)
            );

            if (handler) {
                return handler.execute(interaction);
            }
        }

        // Modal submissions
        if (interaction.isModalSubmit()) {
            const handlers = await modalHandlersPromise;

            const handler = handlers.find(h =>
                interaction.customId.startsWith(h.customId)
            );

            if (handler) {
                return handler.execute(interaction);
            }
        }

        // String select menus
        if (interaction.isStringSelectMenu()) {
            const handlers = await menuHandlersPromise;

            const handler = handlers.find(h =>
                interaction.customId.startsWith(h.customId)
            );

            if (handler) {
                return handler.execute(interaction);
            }
        }

        // Slash commands
        if (interaction.isChatInputCommand()) {

            if (!interaction.member.roles.cache.has(ALLOWED_ROLE_ID)) {
                return interaction.reply({
                    content: "❌ You don't have permission to use commands!",
                    flags: MessageFlags.Ephemeral
                });
            }

            const command = commands.find(
                cmd => cmd.data.name === interaction.commandName
            );

            if (!command) return;

            return command.execute(interaction);
        }
    }
};


async function loadHandlers(type) {

    const interactionFolders = findInteractionFolders(featuresPath);
    const handlerFiles = [];

    for (const folder of interactionFolders) {

        const typeFolder = path.join(folder, type);

        if (!fs.existsSync(typeFolder)) continue;

        handlerFiles.push(...getFiles(typeFolder));
    }

    const results = await Promise.all(
        handlerFiles.map(async file => {

            try {
                const module = await import(pathToFileURL(file).href);

                if (
                    !module.default?.customId ||
                    typeof module.default.execute !== 'function'
                ) {
                    console.warn(`Invalid interaction handler: ${file}`);
                    return null;
                }

                return module.default;

            } catch (error) {
                console.error(`Failed to load handler: ${file}`, error);
                return null;
            }
        })
    );

    const handlers = results.filter(Boolean);

    console.log(`Loaded ${handlers.length} ${type} handlers.`);

    return handlers;
}


function findInteractionFolders(directory) {

    const folders = [];

    if (!fs.existsSync(directory)) return folders;

    const entries = fs.readdirSync(directory, {
        withFileTypes: true
    });

    for (const entry of entries) {

        if (!entry.isDirectory()) continue;

        const fullPath = path.join(directory, entry.name);

        if (entry.name === 'interactions') {
            folders.push(fullPath);
        } else {
            folders.push(...findInteractionFolders(fullPath));
        }
    }

    return folders;
}


function getFiles(directory) {

    const files = [];

    if (!fs.existsSync(directory)) return files;

    const entries = fs.readdirSync(directory, {
        withFileTypes: true
    });

    for (const entry of entries) {

        const fullPath = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            files.push(...getFiles(fullPath));
        } else if (entry.isFile() && entry.name.endsWith('.js')) {
            files.push(fullPath);
        }
    }

    return files;
}
