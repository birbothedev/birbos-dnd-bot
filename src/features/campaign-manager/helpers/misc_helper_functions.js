import { getSessionBySessionId, getAllSignUpsForSession } from "../../../data/db-commands/campaign-manager/sessions_db_commands.js";
import { createSessionScheduleComponent } from "../components/session-components/session_schedule_component.js";
import { getCampaignByCampaignID } from "../../../data/db-commands/campaign-manager/campaign_db_commands.js";
import { getCharacterByCharacterID } from "../../../data/db-commands/adventurer-kit/character_db_commands.js";
import { getProfileByUserAndServerID } from "../../../data/db-commands/adventurer-guild/player_profile_db_commands.js";


export function updateSessionSchedulerComponent(sessionId, campaignId, unixDate){
    const signupCount = getAllSignUpsForSession(sessionId);
    const session = getSessionBySessionId(sessionId);
    const campaign = getCampaignByCampaignID(campaignId);

    const date_formatted = `<t:${unixDate}:F>`
    
    let signUpText =`### 👀 Current Attendees\n\n`;

    if (signupCount.length >= 1){
        for (const count of signupCount){
            const character = getCharacterByCharacterID(count.attending_character_id, count.character_user_id_text);

            signUpText += `**${character.character_name}**: Level ${character.character_level} ${character.character_race} ${character.character_class}\n`
        }
    } else {
        signUpText += "No characters currently registered to attend the session."
    }

    return createSessionScheduleComponent(campaign.name, date_formatted, session.session_description, campaignId, unixDate, sessionId, signUpText);

}

export function checkForPlayerServerProfile(userId, serverId){
    const player = getProfileByUserAndServerID(userId, serverId);

    if (!player){
        return false;
    } 

    return true;
}