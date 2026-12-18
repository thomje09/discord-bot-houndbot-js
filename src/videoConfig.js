// ============================================================================================================
// This is Hound4004's Discord bot called Houndbot4004 for his Discorder Server "Houndcord4004" 
// videoConfig.js 
// last updated: (12/18/2026)
// This is for mesage templates, and other changeable things used in the main index
// ============================================================================================================

const { TEST_MODE } = require('./testMode.js'); //determans from this other file if it should ping or show test message
//const TEST_MODE = 0;

if (TEST_MODE === 0) {
    module.exports = {
        Discord_Video_channel: process.env.DISCORD_Video_ID,
        messageTemplateMCN: "**<@&1107297102788300911>** **<@&1107294677171974207>**  **{author}** just Posted a News Video: **{title}**! **{url}** go check it out!👍",
        messageTemplate: "**<@&1107294677171974207>**, **{author}** just uploaded a video **{title}**! **{url}** go check it out!👍",
        messageTemplateSHT: "**<@&1112062613640200292>**, **{author}** just uploaded a short **{title}**! **{url}** go check it out!👍",
        channel_id: process.env.CHANNEL_Video_ID,
        watchInterval: 80000
    }
}

// ============================================================================================================
//The following is for when the bot is being worked on to prevent un-nesisary pinging
// ============================================================================================================

if (TEST_MODE === 1) {
    var Wip_Msg = " I am being tested right now, this is only here because my brains are being torn apart! This is a much better message than getting pinged!"
    module.exports = {
        Discord_Video_channel: process.env.DISCORD_Video_ID,
        messageTemplateMCN: Wip_Msg,
        messageTemplate: Wip_Msg,
        messageTemplateSHT: Wip_Msg,
        channel_id: process.env.CHANNEL_Video_ID,
        watchInterval: 80000
    }
}

// ============================================================================================================
//The following code is for when the bot is being worked on to prevent un-nesisary pinging
//But specifically to make sure video data is still being read and posted, just without the ping.
//This is for specifically testing the video function.
// ============================================================================================================

if (TEST_MODE === 2) {
    module.exports = {
        Discord_Video_channel: process.env.DISCORD_Video_ID,
        messageTemplateMCN: "**Everyone** **<@&1107294677171974207>**  **{author}** just Posted a News Video: **{title}**! **{url}** go check it out!👍",
        messageTemplate: "**Everyone**, **{author}** just uploaded a video **{title}**! **{url}** go check it out!👍",
        messageTemplateSHT: "**Everyone**, **{author}** just uploaded a short **{title}**! **{url}** go check it out!👍",
        channel_id: process.env.CHANNEL_Video_ID,
        watchInterval: 80000
    }
}
