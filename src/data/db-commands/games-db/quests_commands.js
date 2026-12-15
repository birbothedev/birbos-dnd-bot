import { db } from "../../../database.js";

export function addActiveQuestToDB(userId, serverId, xpReward, goldReward, questName, questDesc){
    const row = db.prepare(`
            INSERT INTO quests_table
            (user_id, server_id, xp_reward, quest_name, quest_description, gold_reward)
            VALUES (?, ?, ?, ?, ?, ?)
            `).run(
                userId, serverId, xpReward, questName, questDesc, goldReward
            );
    return row.changes;
}

// only retrieve active quests not already accepted by player
export function getActiveQuestsInServer(serverId, player_profile_id){
    const recentRows = db.prepare(`
        SELECT * FROM quests_table 
        WHERE server_id = ?
        AND NOT EXISTS (
            SELECT * FROM player_quests
            WHERE player_quests.quest_id = quests_table.id
            AND player_quests.player_profile_id = ?
        )
        ORDER BY id DESC 
        LIMIT 6
    `).all(serverId, player_profile_id);

    return recentRows;
}

export function addAcceptedQuestToPlayerProfile(questId, playerProfileId){
    const row = db.prepare(`
        INSERT INTO player_quests
        (quest_id, player_profile_id)
        VALUES (?, ?)
        `).run(
            questId, playerProfileId
        );
    return row.changes;
}

export function checkForActiveQuestLimit(player_profile_id){
    const row = db.prepare(`
        SELECT * FROM player_quests 
        WHERE player_profile_id = ? and is_active = 1
    `).all(player_profile_id);

    return row.count;
}

export function getActivePlayerQuests(player_profile_id){
    const row = db.prepare(`
        SELECT * FROM player_quests 
        WHERE CAST(player_profile_id AS INTEGER) = ? and is_active = 1
    `).all(player_profile_id);

    return row;
}

export function getServerQuestByQuestId(serverId, questId){
    const row = db.prepare(`
        SELECT * FROM quests_table 
        WHERE CAST(server_id AS INTEGER) = ? and id = ?
    `).get(serverId, questId);

    return row;
}

export function deleteQuestFromServer(serverId, questId, userId){
    const row = db.prepare(`
        DELETE FROM quests_table 
        WHERE CAST(server_id AS INTEGER) = ? and id = ? and CAST(user_id AS INTEGER) = ?
    `).run(serverId, questId, userId);

    return row.changes;
}

export function deleteQuestFromProfile(profileId, questId){
    const row = db.prepare(`
        DELETE FROM player_quests 
        WHERE player_profile_id = ? and quest_id = ?
    `).run(profileId, questId);

    return row.changes;
}

export function deleteQuestFrom_ALL_Profiles(questId){
    const row = db.prepare(`
        DELETE FROM player_quests 
        WHERE quest_id = ?
    `).run(questId);

    return row.changes;
}