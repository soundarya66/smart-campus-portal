
$(function () {

    // Current year
    $("#year").text(new Date().getFullYear());

    // Mobile menu
    $("#toggle").on("click", function () {
        $("header nav").toggleClass("open");
    });

    $("header nav a").on("click", function () {
        $("header nav").removeClass("open");
    });

    // Registration form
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
            const usn = val("usn").toUpperCase();

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                $("#message").text("Enter a valid email.");
                return;
            }

            if (!/^[+()\d\s.-]{7,20}$/.test(phone)) {
                $("#message").text("Enter a valid phone number.");
                return;
            }

            const c = window.SUPABASE_CONFIG;

            if (!c || !c.url || !c.anonKey ||
                c.url.includes("YOUR_") ||
                c.anonKey.includes("YOUR_")) {
                $("#message").text("Configure Supabase in config.js first.");
                return;
            }

            const data = {
                full_name: val("full_name"),
                usn: usn,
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

                if (error) {
                    if (error.code === "23505") {
                        $("#message").text(
                            "Student already registered. Duplicate registration is not allowed."
                        );
                        return;
                    }

                    throw error;
                }

                $("#registrationForm").hide();
                $("#success").prop("hidden", false);

            } catch (err) {
                $("#message").text("Could not save: " + err.message);
            }
        });
    }

    // Swipe navigation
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
        startX = e.changedTouches[0].screenX;
        startY = e.changedTouches[0].screenY;
    }, { passive: true });

    document.addEventListener("touchend", function (e) {

        const endX = e.changedTouches[0].screenX;
        const endY = e.changedTouches[0].screenY;

        const diffX = startX - endX;
        const diffY = startY - endY;

        if (Math.abs(diffX) < 100 ||
            Math.abs(diffX) < Math.abs(diffY)) {
            return;
        }

        const path = window.location.pathname;
        const currentPage = path.substring(path.lastIndexOf("/") + 1) || "index.html";

        const currentIndex = pages.indexOf(currentPage);

        if (currentIndex === -1) return;

        let nextIndex = currentIndex;

        if (diffX > 0 && currentIndex < pages.length - 1) {
            nextIndex++;
        } else if (diffX < 0 && currentIndex > 0) {
            nextIndex--;
        } else {
            return;
        }

        const basePath = path.substring(0, path.lastIndexOf("/") + 1);

        window.location.href = basePath + pages[nextIndex];

    }, { passive: true });

});
