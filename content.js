console.log("🕷️ Spidey Sense Running");

// Suspicious patterns
const suspiciousPatterns = [
    // Basic
    "http://",
    "login",
    "verify",
    "update",
    "bank",
    "account",
    "secure",

    // URL tricks
    "@",
    "-secure",
    "free",
    "bonus",
    "offer",

    // Shorteners
    "bit.ly",
    "tinyurl",
    "goo.gl",
    "t.co",

    // Piracy / illegal downloads
    "torrent",
    "pirate",
    "1337x",
    "yts",
    "moviesfree",
    "downloadfree",
    "cracked",
    "modapk",

    // Fake apps / scams
    "apk",
    "hack",
    "generator",
    "giveaway",
    "earnmoney",

    // Suspicious domains
    ".xyz",
    ".top",
    ".gq",
    ".tk",
    ".ml"
];

// Extract real URL (for Google links)
function extractURL(url) {
    if (url.includes("google.com/url?q=")) {
        const params = new URL(url).searchParams;
        return params.get("q") || url;
    }
    return url;
}

// 🔥 Risk Level System
function getRiskLevel(url) {
    url = url.toLowerCase();

    if (url.includes("http://") || url.includes("bit.ly") || url.includes("tinyurl")) {
        return { level: "HIGH", color: "red" };
    }
    if (url.includes("login") || url.includes("verify") || url.includes("bank")) {
        return { level: "MEDIUM", color: "orange" };
    }
    return { level: "LOW", color: "green" };
}

// 🚨 Custom Popup UI
function showWarningPopup(url, onContinue) {
    const risk = getRiskLevel(url);

    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.backgroundColor = "rgba(0,0,0,0.7)";
    overlay.style.zIndex = "9999";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";

    const box = document.createElement("div");
    box.style.background = "#ffffff";
    box.style.padding = "25px";
    box.style.borderRadius = "12px";
    box.style.width = "340px";
    box.style.textAlign = "center";
    box.style.boxShadow = "0 0 20px rgba(0,0,0,0.4)";

    box.innerHTML = `
        <h2 style="color:red;">⚠️ Spidey Warning</h2>
        <p style="color:#333;">This link may be unsafe!</p>
        
        <p style="font-size:12px;word-break:break-all;color:#555;">
            ${url}
        </p>

        <p style="font-weight:bold; color:${risk.color};">
            Risk Level: ${risk.level}
        </p>

        <div style="margin-top:15px;">
            <button id="continueBtn" style="
                padding:10px 18px;
                background:red;
                color:white;
                border:none;
                border-radius:6px;
                cursor:pointer;
                margin-right:10px;
            ">Continue</button>

            <button id="cancelBtn" style="
                padding:10px 18px;
                background:#666;
                color:white;
                border:none;
                border-radius:6px;
                cursor:pointer;
            ">Cancel</button>
        </div>
    `;

    overlay.appendChild(box);
    document.body.appendChild(overlay);

    document.getElementById("continueBtn").onclick = () => {
        document.body.removeChild(overlay);
        onContinue();
    };

    document.getElementById("cancelBtn").onclick = () => {
        document.body.removeChild(overlay);
    };
}

// 🎯 Highlight suspicious links
document.querySelectorAll("a").forEach(link => {
    let url = extractURL(link.href);

    let isSuspicious = suspiciousPatterns.some(pattern =>
        url.toLowerCase().includes(pattern)
    );

    if (isSuspicious) {
        link.style.border = "2px solid red";
        link.style.backgroundColor = "#ffcccc";
        link.style.color = "black";
        link.title = "⚠️ Suspicious link detected!";
    }
});

// 🚨 Global click interception
document.addEventListener("click", function (e) {
    let target = e.target.closest("a");
    if (!target) return;

    let url = extractURL(target.href);

    let isSuspicious = suspiciousPatterns.some(pattern =>
        url.toLowerCase().includes(pattern)
    );

    if (isSuspicious) {
        e.preventDefault();
        e.stopPropagation();

        showWarningPopup(url, () => {
            window.location.href = url;
        });
    }
});