    const burgerButton = document.querySelector("#burger-button");
    const navigation = document.querySelector("#main-navigation");

    const themeButtons = [
        document.getElementById("theme-toggle"),
        document.getElementById("theme-toggle-mobile")
    ];

    const body = document.body;

    // Burger menu
    if (burgerButton && navigation) {
        burgerButton.addEventListener("click", () => {
            const isOpen = !navigation.classList.contains("hidden");

            navigation.classList.toggle("hidden");
            burgerButton.setAttribute("aria-expanded", String(!isOpen));
        });
            navigation.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navigation.classList.add("hidden");
                burgerButton.setAttribute("aria-expanded", "false");
            });
        });
    }    



    // Apply theme
    function applyTheme(isLight) {
        const classPairs = [
            ["bg-[#0B0B14]", "bg-gray-100"],
            ["bg-[#151525]", "bg-white"],
            ["text-[#F3F4F6]", "text-gray-900"],
            ["text-[#9CA3AF]", "text-gray-600"]
        ];

        document.querySelectorAll("body, body *").forEach((element) => {
            classPairs.forEach(([darkClass, lightClass]) => {
                if (isLight && element.classList.contains(darkClass)) {
                    element.classList.replace(darkClass, lightClass);
                } else if (!isLight && element.classList.contains(lightClass)) {
                    element.classList.replace(lightClass, darkClass);
                }
            });
        });

        body.classList.toggle("light-theme", isLight);
    }

    // Update button text
    function updateThemeButton() {
        const isLight = body.classList.contains("light-theme");

        themeButtons.forEach((button) => {
            if (button) {
                button.textContent = isLight ? "Dark mode" : "Light mode";

                button.setAttribute(
                    "aria-label",
                    isLight ? "Switch to dark theme" : "Switch to light theme"
                );
            }
        });
    }

    // Load saved theme
    const savedTheme = localStorage.getItem("levelup-theme");
    applyTheme(savedTheme === "light");
    updateThemeButton();

    // Cards added later by JavaScript (news.js) get the current theme too
    document.addEventListener("levelup:content-changed", () => {
        applyTheme(body.classList.contains("light-theme"));
    });

    // Theme buttons
    themeButtons.forEach((button) => {
        if (button) {
            button.addEventListener("click", () => {
                const isLight = !body.classList.contains("light-theme");

                applyTheme(isLight);

                localStorage.setItem(
                    "levelup-theme",
                    isLight ? "light" : "dark"
                );

                updateThemeButton();
            });
        }
    });

    // Top button
        const topButton = document.querySelector("#back-to-top");
    if (topButton) {
        window.addEventListener("scroll", () => {
            topButton.classList.toggle("hidden", window.scrollY <= 350);
        });
        topButton.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    };




