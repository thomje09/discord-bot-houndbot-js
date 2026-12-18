// ============================================================================================================
// Houndbot4004
// holidays.js
// last updated: (12/18/2026)
// ============================================================================================================
const fs = require("fs");
const client = require('./client.js');

//========================================================================
// Daily scheduler — fires at 9:00 AM - last updated (12/18/2026)
//========================================================================
function scheduleHolidayPost() {
    const now = new Date();
    const next = new Date(now);
    //next.setHours(9, 0, 0, 0); // 9:00am
    next.setHours(15, 0, 0, 0); // TEST: 3:00pm

    if (next <= now) next.setDate(next.getDate() + 1); // already passed? → tomorrow

    const delay = next - now;
    console.log(`📅 Next holiday post: ${next.toString()}`);

    setTimeout(() => {
        Random_Holiday_of_the_Day();
        scheduleHolidayPost(); // re-arm for tomorrow
    }, delay);
}


//========================================================================
// Random Holiday of the Day - last updated (3/28/2026)
//========================================================================
let lastHolidayDate = "";

function Random_Holiday_of_the_Day() {
    const today = new Date();
    const todayMonth = today.getMonth() + 1;  // 3 (number)
    const todayDay = today.getDate();         // 28 (number)
    const fullDate = today.toDateString();

    // If we already posted today, stop
    if (lastHolidayDate === fullDate) return;

    const holidayChannel = client.channels.cache.get(process.env.DISCORD_HOLLIDAY_CHAT_ID);

    try {
        const data = fs.readFileSync('./Random Holidays.txt', 'utf8');
        const lines = data.split('\n');

        let holidayMessage = "No special holiday found... Hmmm.. yell at Hound4004 to fix me!";
        for (const line of lines) {
            // Get the date part (first 5 characters like "03/28")
            const datePart = line.substring(0, 5);
            const fileMonth = parseInt(datePart.substring(0, 2));  // "03" → 3
            const fileDay = parseInt(datePart.substring(3, 5));    // "28" → 28

            if ((fileMonth === todayMonth) && (fileDay === todayDay)) {
                holidayMessage = line.substring(6);
                break;
            }
        }

        // Moveable holidays (computed)
        const easter = easterDate(today.getFullYear());
        if ((todayMonth === (easter.getMonth() + 1)) && (todayDay === easter.getDate())) {
            holidayMessage = holidayMessage = "And Happy Easter 🐇";
        }

        const thanksgiving = thanksgivingDate(today.getFullYear());
        if ((todayMonth === (thanksgiving.getMonth() + 1)) && (todayDay === thanksgiving.getDate())) {
            holidayMessage = holidayMessage = "And Happy Thanksgiving 🦃";
        }

        const formattedDate = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
        holidayChannel.send(`📅 **${formattedDate}**\n🎉 Today's Random Holiday: **${holidayMessage}**`);
        lastHolidayDate = fullDate;
        console.log(`📅 Sent holiday: ${holidayMessage}`);

    } catch (error) {
        console.error('Holiday error:', error.message);
    }
}


//========================================================================
// Moveable holiday dates (computed) - last updated (12/18/2026)
//========================================================================
function easterDate(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month - 1, day);
}

function thanksgivingDate(year) {
    const d = new Date(year, 10, 1);           // Nov 1
    const firstThu = (4 - d.getDay() + 7) % 7; // days until first Thursday
    d.setDate(1 + firstThu + 21);              // +3 weeks = 4th Thursday
    return d;
}

//========================================================================
// END Random Holiday
//========================================================================
module.exports = { Random_Holiday_of_the_Day, scheduleHolidayPost };

