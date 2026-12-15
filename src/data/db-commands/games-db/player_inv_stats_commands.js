import { db } from "../../../database.js";

// amount can be a positive or negative number to add or subtract
export function updatePlayerGoldCount(userId, serverId, amount){
    const row = db.prepare(`
            UPDATE player_tavern_profile
            SET gold_count = gold_count + ?
            WHERE CAST(server_id AS INTEGER) = ? and CAST(user_id AS INTEGER) = ?
        `).run(amount, serverId, userId);
    
    return row.changes;
}

export function updatePlayerGamesWonCount(userId, serverId, amount){
    const row = db.prepare(`
            UPDATE player_tavern_profile
            SET games_won_count = games_won_count + ?
            WHERE CAST(server_id AS INTEGER) = ? and CAST(user_id AS INTEGER) = ?
        `).run(amount, serverId, userId);
    
    return row.changes;
}

export function updatePlayerGamesLostCount(userId, serverId, amount){
    const row = db.prepare(`
            UPDATE player_tavern_profile
            SET total_games_lost_count = total_games_lost_count + ?
            WHERE CAST(server_id AS INTEGER) = ? and CAST(user_id AS INTEGER) = ?
        `).run(amount, serverId, userId);
    
    return row.changes;
}

export function updatePlayerBlackJackGamesWonCount(userId, serverId, amount){
    const row = db.prepare(`
            UPDATE player_tavern_profile
            SET blackjack_games_won_count = blackjack_games_won_count + ?
            WHERE CAST(server_id AS INTEGER) = ? and CAST(user_id AS INTEGER) = ?
        `).run(amount, serverId, userId);
    
    return row.changes;
}

export function giveOrRemoveXPToPlayerAndUpdateLevel(userId, serverId, amount){
    const row = db.prepare(`
            UPDATE player_tavern_profile
            SET xp_count = MAX(0, xp_count + ?)
            WHERE CAST(server_id AS INTEGER) = ? and CAST(user_id AS INTEGER) = ?
        `).run(amount, serverId, userId);

    checkForPlayerLevelUpdate(userId, serverId);
    
    return row.changes;
}

export function checkForPlayerLevelUpdate(userId, serverId){
    const xp = db.prepare(`
        SELECT xp_count FROM player_tavern_profile 
        WHERE CAST(server_id AS INTEGER) = ? and CAST(user_id AS INTEGER) = ?
    `).get(serverId, userId);

    const dbLevel = db.prepare(`
        SELECT player_level FROM player_tavern_profile 
        WHERE CAST(server_id AS INTEGER) = ? and CAST(user_id AS INTEGER) = ?
    `).get(serverId, userId);

    if (!xp || !dbLevel) return 0;

    let correctLevel = 0;
    let xpRequired = 0;

    while (xp.xp_count >= xpRequired + (2 * (correctLevel + 1) * (correctLevel + 2)) && correctLevel < 100) {
        correctLevel++;
        xpRequired += 2 * correctLevel * (correctLevel + 1);
    }

    if (correctLevel !== dbLevel.player_level){

        const update = db.prepare(`
            UPDATE player_tavern_profile
            SET player_level = ?
            WHERE CAST(server_id AS INTEGER) = ? and CAST(user_id AS INTEGER) = ?
        `).run(correctLevel, serverId, userId);

        return update.changes;
    }

    return 0;
}