
$(function () {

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

            if (!c || !c.url || !c.anonKey) {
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
        const diffX = startX - e.changedTouches[0].screenX;
        const diffY = startY - e.changedTouches[0].screenY;

        if (Math.abs(diffX) < 100 ||
            Math.abs(diffX) < Math.abs(diffY)) return;

        const currentPage =
            location.pathname.split("/").pop() || "index.html";

        const index = pages.indexOf(currentPage);

        if (index === -1) return;

        let nextIndex = index;

        if (diffX > 0 && index < pages.length - 1) {
            nextIndex++;
        } else if (diffX < 0 && index > 0) {
            nextIndex--;
        } else {
            return;
        }

        location.href = pages[nextIndex];
    }, { passive: true });

});
