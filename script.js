
$(function () {
    // Footer year
    $("#year").text(new Date().getFullYear());

    // Mobile navigation menu
    $("#toggle").on("click", function () {
        $("nav").toggleClass("open");
    });

    // Close menu after selecting a page
    $("nav a").on("click", function () {
        $("nav").removeClass("open");
    });

    // Student registration form
    const f = $("#registrationForm")[0];

    if (f) {
        f.addEventListener("submit", async function (e) {
            e.preventDefault();

            $("#message").text("");

            if (!f.checkValidity()) {
                f.reportValidity();
                return;
            }

            const val = n => (f.elements[n]?.value || "").trim();
            const email = val("email");
            const phone = val("phone");

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                $("#message").text("Enter a valid email.");
                return;
            }

            if (phone && !/^[+()\d\s.-]{7,20}$/.test(phone)) {
                $("#message").text("Enter a valid phone number.");
                return;
            }

            const c = window.SUPABASE_CONFIG;

            if (!c || !c.url || !c.anonKey) {
                $("#message").text("Supabase configuration is missing.");
                return;
            }

            const data = {
                full_name: val("full_name"),
                usn: val("usn") || null,
                email: email,
                phone: phone,
                department: val("department"),
                semester: Number(val("semester")),
                gender: val("gender") || null,
                date_of_birth: val("date_of_birth") || null,
                address: val("address"),
                guardian_name: val("guardian_name") || null,
                hobbies: val("hobbies") || null
            };

            try {
                const client = window.supabase.createClient(
                    c.url,
                    c.anonKey
                );

                const { error } = await client
                    .from("student_registrations")
                    .insert([data]);

                if (error) throw error;

                $("#registrationForm").hide();
                $("#success").prop("hidden", false);

            } catch (err) {
                $("#message").text("Could not save: " + err.message);
            }
        });
    }

    // Mobile left and right page swiping
    const pages = [
        "index.html",
        "about.html",
        "courses.html",
        "facilities.html",
        "admission.html",
        "student-registration.html",
        "contact.html"
    ];

    let startX = 0;
    let startY = 0;

    document.addEventListener("touchstart", function (e) {
        if (window.innerWidth > 850) return;

        if (e.target.closest("input, textarea, select, button, a")) return;
        if (document.querySelector("nav.open")) return;

        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });

    document.addEventListener("touchend", function (e) {
        if (window.innerWidth > 850 && startX === 0) return;
        if (startX === 0) return;

        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;

        const dx = endX - startX;
        const dy = endY - startY;

        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.3) {
            const currentPage =
                location.pathname.split("/").pop() || "index.html";

            const index = pages.indexOf(currentPage);

            if (index !== -1) {
                if (dx < 0 && index < pages.length - 1) {
                    location.href = pages[index + 1];
                }

                if (dx > 0 && index > 0) {
                    location.href = pages[index - 1];
                }
            }
        }

        startX = 0;
        startY = 0;
    }, { passive: true });
});

/* PREVIOUS AND NEXT PAGE BUTTONS */

(function () {
    const pages = [
        "index.html",
        "about.html",
        "courses.html",
        "facilities.html",
        "admission.html",
        "student-registration.html",
        "contact.html"
    ];

    const current = location.pathname.split("/").pop() || "index.html";
    const index = pages.indexOf(current);

    if (index === -1) return;

    const navigation = document.createElement("div");
    navigation.className = "page-navigation";

    if (index > 0) {
        const previous = document.createElement("a");
        previous.href = pages[index - 1];
        previous.textContent = "← Previous";
        navigation.appendChild(previous);
    }

    if (index < pages.length - 1) {
        const next = document.createElement("a");
        next.href = pages[index + 1];
        next.textContent = "Next →";
        navigation.appendChild(next);
    }

    document.querySelector("main").appendChild(navigation);
})();
