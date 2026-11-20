import { db } from '../../database.js';

export function getProfileByUserAndServerID(userId, serverId){
    const profile = db.prepare(`
        SELECT *
        FROM player_tavern_profile
        WHERE user_id = ? and server_id = ?
    `).get(userId, serverId);

    return profile;
}

export function addPlayerTavernProfileToDB(userId, serverId, displayName, bioDescription) {
    const row = db.prepare(`
            INSERT INTO player_tavern_profile
            (user_id, server_id, player_display_name, player_bio_description)
            VALUES (?, ?, ?, ?)
            `).run(
                userId, serverId, displayName, bioDescription
            );
    return row.changes;
}