const input = document.getElementById('password-input');
const container = document.getElementById('rules-container');
const log = document.getElementById('system-log');

// State to prevent spamming the victory alert
let hasWon = false;

// Helper for sum of digits
const sumDigits = (str) => {
    return (str.match(/\d/g) || []).reduce((a, b) => a + parseInt(b, 10), 0);
};

// Helper for counting specific characters
const countChar = (str, char) => {
    return str.split(char).length - 1;
};

const rules = [
    // --- SECTION 1: THE BASICS ---
    { id: 1, desc: "Must be at least 50 characters long.", check: v => v.length >= 50 },
    { id: 2, desc: "Must contain an uppercase letter.", check: v => /[A-Z]/.test(v) },
    { id: 3, desc: "Must contain a lowercase letter.", check: v => /[a-z]/.test(v) },
    { id: 4, desc: "Must contain a number.", check: v => /\d/.test(v) },
    { id: 5, desc: "Must contain a special character.", check: v => /[^A-Za-z0-9]/.test(v) },

    // --- SECTION 2: SPECIFIC WORDS ---
    { id: 6, desc: "Must contain 'password'.", check: v => v.toLowerCase().includes("password") },
    { id: 7, desc: "Must contain 'security'.", check: v => v.toLowerCase().includes("security") },
    { id: 8, desc: "Must contain 'qwerty'.", check: v => v.toLowerCase().includes("qwerty") },
    { id: 9, desc: "Must contain 'admin'.", check: v => v.toLowerCase().includes("admin") },
    { id: 10, desc: "Must contain 'user'.", check: v => v.toLowerCase().includes("user") },

    // --- SECTION 3: MATH & NUMBERS ---
    { id: 11, desc: "Must contain Pi (3.14).", check: v => v.includes("3.14") },
    { id: 12, desc: "Must contain Euler's number (2.71).", check: v => v.includes("2.71") },
    { id: 13, desc: "The sum of all digits must be exactly 100.", check: v => sumDigits(v) === 100 },
    { id: 14, desc: "Must contain the number '69'.", check: v => v.includes("69") },
    { id: 15, desc: "Must contain the number '420'.", check: v => v.includes("420") },
    { id: 16, desc: "Must contain a Roman Numeral 'X'.", check: v => v.includes("X") },
    { id: 17, desc: "Must contain a Roman Numeral 'V'.", check: v => v.includes("V") },
    { id: 18, desc: "Must contain a Roman Numeral 'M'.", check: v => v.includes("M") },

    // --- SECTION 4: INTERNET & TECH ---
    { id: 19, desc: "Must look like an email (@).", check: v => v.includes("@") },
    { id: 20, desc: "Must contain a domain extension (.com).", check: v => v.includes(".com") },
    { id: 21, desc: "Must contain 'https://'.", check: v => v.includes("https://") },
    { id: 22, desc: "Must contain 'www.'", check: v => v.includes("www.") },
    { id: 23, desc: "Must contain a valid hex color (#FFF).", check: v => /#[0-9A-Fa-f]{3}/.test(v) },
    { id: 24, desc: "Must contain 'sudo'.", check: v => v.includes("sudo") },
    { id: 25, desc: "Must contain '.exe'.", check: v => v.includes(".exe") },
    { id: 26, desc: "Must contain '.png'.", check: v => v.includes(".png") },

    // --- SECTION 5: GEOGRAPHY & SCIENCE ---
    { id: 27, desc: "Must contain 'Asia'.", check: v => v.includes("Asia") },
    { id: 28, desc: "Must contain 'Africa'.", check: v => v.includes("Africa") },
    { id: 29, desc: "Must contain 'H2O'.", check: v => v.includes("H2O") },
    { id: 30, desc: "Must contain the speed of light 'c'.", check: v => v.includes("c") },
    { id: 31, desc: "Must contain 'DNA'.", check: v => v.includes("DNA") },

    // --- SECTION 6: EMOJIS & SYMBOLS ---
    { id: 32, desc: "Must contain exactly 3 emojis.", check: v => (v.match(/\p{Emoji_Presentation}/gu) || []).length === 3 },
    { id: 33, desc: "Must contain a dollar sign ($).", check: v => v.includes("$") },
    { id: 34, desc: "Must contain a percent sign (%).", check: v => v.includes("%") },
    { id: 35, desc: "Must contain a caret (^).", check: v => v.includes("^") },
    { id: 36, desc: "Must contain an ampersand (&).", check: v => v.includes("&") },

    // --- SECTION 7: FORMATTING & STRUCTURE ---
    { id: 37, desc: "Must start with 'I'.", check: v => v.startsWith("I") },
    { id: 38, desc: "Must end with '?'.", check: v => v.endsWith("?") },
    { id: 39, desc: "Must contain brackets [].", check: v => v.includes("[") && v.includes("]") },
    { id: 40, desc: "Must contain curly braces {}.", check: v => v.includes("{") && v.includes("}") },
    { id: 41, desc: "Must contain no spaces.", check: v => !v.includes(" ") },
    { id: 42, desc: "Must contain a palindrome 'racecar'.", check: v => v.includes("racecar") },

    // --- SECTION 8: TIME & DATE ---
    { id: 43, desc: "Must contain the current year.", check: v => v.includes(new Date().getFullYear().toString()) },
    { id: 44, desc: "Must contain 'January'.", check: v => v.toLowerCase().includes("january") },
    { id: 45, desc: "Must contain 'Monday'.", check: v => v.toLowerCase().includes("monday") },
    { id: 46, desc: "Must contain 'AM'.", check: v => v.includes("AM") },
    { id: 47, desc: "Must contain 'PM'.", check: v => v.includes("PM") },

    // --- SECTION 9: THE META RULES ---
    { id: 48, desc: "Must contain 'Rule48'.", check: v => v.includes("Rule48") },
    { id: 49, desc: "Must contain 'Impossible'.", check: v => v.toLowerCase().includes("impossible") },
    { id: 50, desc: "Length must be an even number.", check: v => v.length % 2 === 0 }
];

// ... [Keep your rules and sumDigits helpers from before] ...

function update() {
    let v = input.value;
    container.innerHTML = '';
    
    // Update length counter UI
    document.getElementById('char-count').innerText = v.length.toString().padStart(2, '0');

    let unmet = rules.filter(r => !r.check(v));
    let met = rules.filter(r => r.check(v));
    
    // Update Progress Bar
    const progress = (met.length / rules.length) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;

    // Render Rules
    unmet.forEach(r => {
        let el = document.createElement('div');
        el.className = 'rule-card invalid'; // Using your CSS class names
        el.innerHTML = `<p>RULE ${r.id}: ${r.desc}</p>`;
        container.appendChild(el);
    });

    met.forEach(r => {
        let el = document.createElement('div');
        el.className = 'rule-card valid'; // Using your CSS class names
        el.innerHTML = `<p>RULE ${r.id}: ${r.desc}</p>`;
        container.appendChild(el);
    });

    // NEW WIN CONDITION LOGIC
    if (unmet.length === 0 && v.length > 0) {
        document.getElementById('system-log').innerText = "BREACHED";
        document.getElementById('system-log').style.color = "var(--success-green)";
        
        // Show the custom modal instead of alert
        const modal = document.getElementById('victory-modal');
        modal.style.display = 'flex';
    }
}

input.addEventListener('input', update);
// Initial run
update();