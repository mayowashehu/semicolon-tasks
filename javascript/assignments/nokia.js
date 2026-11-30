const prompt = require('prompt-sync')();

function main_menu() {
    while (true) {
    console.log("\n\t\tNOKIA MAIN MENU OPTIONS - PICK AN OPTION\n");
          console.log("1. Phone book\t\t2. Messages\t\t3. Chat");
       console.log("4. Call register\t5. Tones\t\t6. Settings");
          console.log("7. Call divert\t\t8. Music\t\t9. Games");
         console.log("10. Calculator\t\t11. Reminders\t\t12. Clock");
        console.log("13. Profiles\t\t14. Services\t\t15. SIM Services");
        console.log("0. Exit\n");

        let choice = prompt("Enter choice: ");
        if (choice !== null) {
            choice = choice.trim();
        }

        switch (choice) {
            case "1":
                phone_book();
                break;
            case "2":
                messages();
                break;
            case "3":
                console.log("You entered chat");
                break;
            case "4":
                call_register();
                break;
            case "5":
                tones();
                break;
            case "6":
                settings();
                break;
            case "7":
                console.log("You entered call divert*");
                break;
            case "8":
                music();
                break;
            case "9":
                console.log("You entered games");
                break;
            case "10":
                console.log("You entered calculator");
                break;
            case "11":
                console.log("You entered Reminders");
                break;
            case "12":
                clock();
                break;
            case "13":
                console.log("you entered profiles");
                break;
            case "14":
                console.log("you entered Services");
                break;
            case "15":
                console.log("you entered SIM Services");
                break;
            case "0":
            case null:
                console.log("Goodbye YamSki!");
                return;
            default:
                console.log("Enter valid choice");
        }
    }
}

// THE MENU FUNCTIONS BELOW....

// MENU 1: PHONE BOOK

function phone_book() {
    while (true) {
        console.log("\n\t\t--- PHONE BOOK ---\n");
        console.log("1. Search\t\t2. Service Nos.\t\t3. Add name");
        console.log("4. Erase\t\t5. Edit\t\t\t6. Copy");
        console.log("7. Assign tone\t\t8. Send b'card\t\t9. Options");
        console.log("10. Speed dials\t\t11. Voice tags\t\t0. Back\n");

        let option = prompt("Enter option: ");
        if (option !== null) {
            option = option.trim();
        }

        switch (option) {
            case "1":
                console.log("You opened Search");
                break;
            case "2":
                console.log("You opened Service Nos.");
                break;
            case "3":
                console.log("You opened Add name");
                break;
            case "4":
                console.log("You opened Erase");
                break;
            case "5":
                console.log("You opened Edit");
                break;
            case "6":
                console.log("You opened Copy");
                break;
            case "7":
                console.log("You opened Assign tone");
                break;
            case "8":
                console.log("You opened Send b'card");
                break;
            case "9":
                phone_book_options();
                break;
            case "10":
                console.log("You opened Speed dials");
                break;
            case "11":
                console.log("You opened Voice tags");
                break;
            case "0":
            case null:
                return;
            default:
                console.log("Invalid option. Enter valid options in the list");
        }
    }
}

function phone_book_options() {
    while (true) {
        console.log("\n--- OPTIONS ---\n");
        console.log("1. Memory in use\t2. Type of view\t\t3. Memory status\t0. Back\n");

        let option = prompt("Enter your option: ");
        if (option !== null) {
            option = option.trim();
        }

        switch (option) {
            case "1":
                console.log("You opened Memory in use");
                break;
            case "2":
                console.log("You opened Type of view");
                break;
            case "3":
                console.log("You opened Memory status");
                break;
            case "0":
            case null:
                return;
            default:
                console.log("Invalid option, enter correct option");
        }
    }
}

// MENU 2: MESSAGES

function messages() {
    while (true) {
        console.log("\n\t\t--- MESSAGES ---\n");
        console.log("1. Write messages\t2. Inbox\t\t3. Outbox");
        console.log("4. Picture messages\t5. Templates\t\t6. Smileys");
        console.log("7. Message settings\t8. Info service\t\t9. Voice mailbox number*");
        console.log("10. Service command editor\t\t\t0. Back\n");

        let option = prompt("Enter option: ");
        if (option !== null) {
            option = option.trim();
        }

        switch (option) {
            case "1":
                console.log("You opened Write messages");
                break;
            case "2":
                console.log("You opened Inbox");
                break;
            case "3":
                console.log("You opened Outbox");
                break;
            case "4":
                console.log("You opened Picture messages");
                break;
            case "5":
                console.log("You opened Templates");
                break;
            case "6":
                console.log("You opened Smileys");
                break;
            case "7":
                message_settings();
                break;
            case "8":
                console.log("You opened Info service");
                break;
            case "9":
                console.log("You opened Voice mailbox number*");
                break;
            case "10":
                console.log("You opened Service command editor");
                break;
            case "0":
            case null:
                return;
            default:
                console.log("Invalid option. Enter valid options in the list");
        }
    }
}

function message_settings() {
    while (true) {
        console.log("\n\t\t--- MESSAGE SETTINGS ---\n");
        console.log("1. Set 1\t\t2. Common\t\t0. Back\n");

        let choice = prompt("Enter choice: ");
        if (choice !== null) {
            choice = choice.trim();
        }

        switch (choice) {
            case "1":
                message_settings_set_1();
                break;
            case "2":
                message_settings_common();
                break;
            case "0":
            case null:
                return;
            default:
                console.log("Invalid option. Choose correct one YamSki!");
        }
    }
}

function message_settings_set_1() {
    while (true) {
        console.log("\n--- MESSAGE SETTINGS: SET 1 ---\n");
        console.log("1. Message centre number\t2. Messages sent as\t3. Message validity");
        console.log("0. Back\n");

        let choice = prompt("Enter option: ");
        if (choice !== null) {
            choice = choice.trim();
        }

        switch (choice) {
            case "1":
                console.log("You opened Message centre number");
                break;
            case "2":
                console.log("You opened Messages sent as");
                break;
            case "3":
                console.log("You opened Message validity");
                break;
            case "0":
            case null:
                return;
            default:
                console.log("Invalid option. Choose correct one YamSki!");
        }
    }
}

function message_settings_common() {
    while (true) {
        console.log("\n--- MESSAGE SETTINGS: COMMON ---\n");
        console.log("1. Delivery reports\t2. Reply via same centre\t3. Character support");
        console.log("0. Back\n");

        let choice = prompt("Enter option: ");
        if (choice !== null) {
            choice = choice.trim();
        }

        switch (choice) {
            case "1":
                console.log("You opened Delivery reports");
                break;
            case "2":
                console.log("You opened Reply via same centre");
                break;
            case "3":
                console.log("You opened Character support");
                break;
            case "0":
            case null:
                return;
            default:
                console.log("Invalid option. Choose correct one YamSki!");
        }
    }
}

// MENU 4: CALL REGISTER

function call_register() {
    while (true) {
        console.log("\n\t\t--- CALL REGISTER ---\n");
        console.log("1. Missed calls\t\t2. Received calls\t3. Dialled numbers");
        console.log("4. Erase recent call lists\t5. Show call duration\t6. Show call costs");
        console.log("7. Call cost settings\t8. Prepaid credit\t0. Back\n");

        let option = prompt("Enter option: ");
        if (option !== null) {
            option = option.trim();
        }

        switch (option) {
            case "1":
                console.log("You opened Missed calls");
                break;
            case "2":
                console.log("You opened Received calls");
                break;
            case "3":
                console.log("You opened Dialled numbers");
                break;
            case "4":
                console.log("You opened Erase recent call lists");
                break;
            case "5":
                show_call_duration();
                break;
            case "6":
                show_call_costs();
                break;
            case "7":
                call_cost_settings();
                break;
            case "8":
                console.log("You opened Prepaid credit");
                break;
            case "0":
                return;
            default:
                console.log("Invalid option. Choose correct one YamSki!");
            }
        }
}

function show_call_duration(){
    while (true) {
        console.log("\n--- SHOW CALL DURATION ---\n");
        console.log("1. Last call duration\t\t2. All calls' duration\t\t3. Received calls' duration");
        console.log("4. Dialled calls' duration\t5. Clear timers\t\t\t0. Back\n");

        let option = prompt("Enter option: ").trim();

        switch (option) {
            case "1":
                console.log("You opened Last call duration");
                break;
            case "2":
                console.log("You opened All calls' duration");
                break;
            case "3":
                console.log("You opened Received calls' duration");
                break;
            case "4":
                console.log("You opened Dialled calls' duration");
                break;
            case "5":
                console.log("You opened Clear timers");
                break;
            case "0":
                return;
            default:
                console.log("Invalid option. Choose correct one YamSki!");
        }
    }
}

function show_call_costs(){
    while (true) {
        console.log("\n--- SHOW CALL COSTS ---\n");
        console.log("1. Last call cost\t2. All calls' cost\t3. Clear counters\t0. Back\n");

        let option = prompt("Enter option: ").trim();

        switch (option) {
            case "1":
                console.log("You opened Last call cost");
                break;
            case "2":
                console.log("You opened All calls' cost");
                break;
            case "3":
                console.log("You opened Clear counters");
                break;
            case "0":
                return;
            default:
                console.log("Invalid option. Choose correct one YamSki!");
        }
    }
}

function call_cost_settings() {
    while (true) {
        console.log("\n--- CALL COST SETTINGS ---\n");
        console.log("1. Call cost limit\t2. Show costs in\t0. Back\n");

        let option = prompt("Enter option: ").trim();

        switch (option) {
            case "1":
                console.log("You opened Call cost limit");
                break;
            case "2":
                console.log("You opened Show costs in");
                break;
            case "0":
                return;
            default:
                console.log("Invalid option. Choose correct one YamSki!");
        }
    }
}

//MENU 5:TONES

function tones() {
    while (true) {
        console.log("\n\t\t--- TONES ---\n");
        console.log("1. Ringing tone\t\t2. Ringing volume\t3. Incoming call alert");
        console.log("4. Message alert tone\t5. Keypad tones\t\t6. Warning tones");
        console.log("7. Vibrating alert\t8. Screen saver\t\t0. Back\n");

        let option = prompt("Enter option: ").trim();

        switch (option) {
            case "1":
                console.log("You opened Ringing tone");
                break;
            case "2":
                console.log("You opened Ringing volume");
                break;
            case "3":
                console.log("You opened Incoming call alert");
                break;
            case "4":
                console.log("You opened Message alert tone");
                break;
            case "5":
                console.log("You opened Keypad tones");
                break;
            case "6":
                console.log("You opened Warning tones");
                break;
            case "7":
                console.log("You opened Vibrating alert");
                break;
            case "8":
                console.log("You opened Screen saver");
                break;
            case "0":
                return;
            default:
                console.log("Invalid option. Choose correct one YamSki!");
        }
    }
}

//MENU6: SETTINGS

function settings(){
    while (true) {
        console.log("\n\t\t--- SETTINGS ---\n");
        console.log("1. Call settings\t\t2. Phone settings");
        console.log("3. Security settings\t\t4. Restore factory settings");
        console.log("0. Back\n");

        let option = prompt("Enter option: ").trim();

        switch (option) {
            case "1":
                call_settings();
                break;
            case "2":
                phone_settings();
                break;
            case "3":
                security_settings();
                break;
            case "4":
                console.log("You opened Restore factory settings");
                break;
            case "0":
                return;
            default:
                console.log("Invalid option. Choose correct one YamSki!");
        }
    }
}

function call_settings () {
    while (true) {
        console.log("\n--- CALL SETTINGS ---\n");
        console.log("1. Automatic redial\t\t2. Speed dialling\t\t3. Call waiting options");
        console.log("4. Own number sending\t\t5. Phone line in use\t\t6. Automatic answer*");
        console.log("0. Back\n");

        let option = prompt("Enter option: ").trim();

        switch (option) {
            case "1":
                console.log("You opened Automatic redial");
                break;
            case "2":
                console.log("You opened Speed dialling");
                break;
            case "3":
                console.log("You opened Call waiting options");
                break;
            case "4":
                console.log("You opened Own number sending");
                break;
            case "5":
                console.log("You opened Phone line in use");
                break;
            case "6":
                console.log("You opened Automatic answer*");
                break;
            case "0":
                return;
            default:
                console.log("Invalid option. Choose correct one YamSki!");
        }
    }
}

function phone_settings () {
    while (true) {
        console.log("\n--- PHONE SETTINGS ---\n");
        console.log("1. Language\t\t\t2. Cell info display\t\t3. Welcome note");
        console.log("4. Network selection\t\t5. Confirm SIM service actions\t0. Back\n");

        let option = prompt("Enter option: ").trim();

        switch (option) {
            case "1":
                console.log("You opened Language");
                break;
            case "2":
                console.log("You opened Cell info display");
                break;
            case "3":
                console.log("You opened Welcome note");
                break;
            case "4":
                console.log("You opened Network selection");
                break;
            case "5":
                console.log("You opened Confirm SIM service actions");
                break;
            case "0":
                return;
            default:
                console.log("Invalid option. Choose correct one YamSki!");
        }
    }
}

function security_settings() {
    while (true) {
        console.log("\n--- SECURITY SETTINGS ---\n");
        console.log("1. PIN code request\t\t2. Call barring service\t\t3. Fixed dialling");
        console.log("4. Closed user group\t\t5. Security level\t\t6. Change access codes");
        console.log("0. Back\n");

        let option = prompt("Enter option: ").trim();

        switch (option) {
            case "1":
                console.log("You opened PIN code request");
                break;
            case "2":
                console.log("You opened Call barring service");
                break;
            case "3":
                console.log("You opened Fixed dialling");
                break;
            case "4":
                console.log("You opened Closed user group");
                break;
            case "5":
                console.log("You opened Security level");
                break;
            case "6":
                console.log("You opened Change access codes");
                break;
            case "0":
                return;
            default:
                console.log("Invalid option. Choose correct one YamSki!");
        }
    }
}

//Menu 8:MUSic

function music() {
    while (true) {
        console.log("\n\t\t--- MUSIC ---\n");
        console.log("1. Music player\t\t2. Radio\t\t3. Recorder\t\t4. Track list");
        console.log("0. Back\n");

        let option = prompt("Enter option: ").trim();

        switch (option) {
            case "1":
                console.log("You opened Music player");
                break;
            case "2":
                console.log("You opened Radio");
                break;
            case "3":
                console.log("You opened Recorder");
                break;
            case "4":
                console.log("You opened Track list");
                break;
            case "0":
                return;
            default:
                console.log("Invalid option. Choose correct one YamSki!");
        }
    }
}

// MENU12:CLOCK

function clock(){
    while (true) {
        console.log("\n\t\t--- CLOCK ---\n");
        console.log("1. Alarm clock\t\t2. Clock settings\t3. Date setting");
        console.log("4. Stopwatch\t\t5. Countdown timer\t6. Auto update of date and time");
        console.log("0. Back\n");

        let option = prompt("Enter option: ").trim();

        switch (option) {
            case "1":
                console.log("You opened Alarm clock");
                break;
            case "2":
                console.log("You opened Clock settings");
                break;
            case "3":
                console.log("You opened Date setting");
                break;
            case "4":
                console.log("You opened Stopwatch");
                break;
            case "5":
                console.log("You opened Countdown timer");
                break;
            case "6":
                console.log("You opened Auto update of date and time");
                break;
            case "0":
                return;
            default:
                console.log("Invalid option. Choose correct one YamSki!");
            }
        }
    }

// Start menu
main_menu();
