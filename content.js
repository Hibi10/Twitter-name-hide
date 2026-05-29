const myTexts = new Set();

// =========================
// 自分の情報取得
// =========================
function collectMyAccountInfo() {

    myTexts.clear();

    const profile = document.querySelector(
        '[data-testid="SideNav_AccountSwitcher_Button"]'
    );

    if (!profile) return;

    profile.querySelectorAll("span").forEach(el => {

        const text = el.textContent?.trim();

        if (
            text &&
            text.length < 80
        ) {
            myTexts.add(text);
        }
    });

    // aria-label から @username 取得
    const aria = profile.getAttribute("aria-label") || "";

    const match = aria.match(/@[\w_]+/);

    if (match) {
        myTexts.add(match[0]);
    }
}

// =========================
// 透明化
// =========================
function makeTransparent(el) {

    el.style.setProperty(
        "color",
        "transparent",
        "important"
    );

    el.style.setProperty(
        "-webkit-text-fill-color",
        "transparent",
        "important"
    );

    el.style.setProperty(
        "text-shadow",
        "none",
        "important"
    );

    el.style.setProperty(
        "caret-color",
        "transparent",
        "important"
    );
}

// =========================
// アイコン非表示
// =========================
function hideImage(el) {

    el.style.setProperty(
        "opacity",
        "0",
        "important"
    );
}

// =========================
// 左下プロフィール
// =========================
function hideBottomProfile() {

    const profile = document.querySelector(
        '[data-testid="SideNav_AccountSwitcher_Button"]'
    );

    if (!profile) return;

    profile.querySelectorAll("span").forEach(el => {

        const text = el.textContent?.trim();

        if (
            text &&
            (
                myTexts.has(text) ||
                text.startsWith("@")
            )
        ) {
            makeTransparent(el);
        }
    });

    profile.querySelectorAll("img").forEach(img => {
        hideImage(img);
    });
}

// =========================
// 自分の投稿だけ
// =========================
function hideMyTweetNames() {

    const tweets = document.querySelectorAll("article");

    tweets.forEach(tweet => {

        const userName = tweet.querySelector(
            '[data-testid="User-Name"]'
        );

        if (!userName) return;

        const text = userName.textContent?.trim();

        let isMine = false;

        myTexts.forEach(name => {

            if (
                text &&
                text.includes(name)
            ) {
                isMine = true;
            }
        });

        // 自分の投稿だけ
        if (!isMine) return;

        userName.querySelectorAll("span").forEach(el => {

            const text = el.textContent?.trim();

            if (
                text &&
                (
                    myTexts.has(text) ||
                    text.startsWith("@")
                )
            ) {
                makeTransparent(el);
            }
        });
    });
}

// =========================
// 自分のプロフィールだけ
// =========================
function hideMyProfilePage() {

    const profileHeader = document.querySelector(
        '[data-testid="UserName"]'
    );

    if (!profileHeader) return;

    const text = profileHeader.textContent?.trim();

    let isMine = false;

    myTexts.forEach(name => {

        if (
            text &&
            text.includes(name)
        ) {
            isMine = true;
        }
    });

    // 自分のプロフィールだけ
    if (!isMine) return;

    profileHeader.querySelectorAll("span").forEach(el => {

        const text = el.textContent?.trim();

        if (
            text &&
            (
                myTexts.has(text) ||
                text.startsWith("@")
            )
        ) {
            makeTransparent(el);
        }
    });

    // 上部ヘッダー
    const topHeaders = document.querySelectorAll(
        '[data-testid="primaryColumn"] h2 span'
    );

    topHeaders.forEach(span => {

        const text = span.textContent?.trim();

        if (
            text &&
            myTexts.has(text)
        ) {
            makeTransparent(span);
        }
    });
}

// =========================
// アカウント切替
// =========================
function hideAccountSwitcher() {

    const switcher = document.querySelector(
        '[data-testid="HoverCard"]'
    );

    if (!switcher) return;

    const userCells = switcher.querySelectorAll(
        '[data-testid="UserCell"]'
    );

    userCells.forEach(cell => {

        cell.querySelectorAll("span").forEach(span => {

            const text = span.textContent?.trim();

            if (!text) return;

            // @username
            if (
                text.startsWith("@")
            ) {
                makeTransparent(span);
            }

            // 名前
            if (
                !text.startsWith("@") &&
                text.length <= 30
            ) {
                makeTransparent(span);
            }
        });

        // アイコン
        cell.querySelectorAll("img").forEach(img => {
            hideImage(img);
        });
    });

    // ログアウト表示
    const logoutButton = switcher.querySelector(
        '[data-testid="AccountSwitcher_Logout_Button"]'
    );

    if (logoutButton) {

        logoutButton.querySelectorAll("span").forEach(span => {

            const text = span.textContent?.trim();

            if (
                text &&
                text.includes("ログアウト")
            ) {
                makeTransparent(span);
            }
        });
    }
}

// =========================
// メイン
// =========================
function main() {

    collectMyAccountInfo();

    hideBottomProfile();

    hideMyTweetNames();

    hideMyProfilePage();

    hideAccountSwitcher();
}

// 初回
main();

// 動的更新
const observer = new MutationObserver(() => {
    main();
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});
