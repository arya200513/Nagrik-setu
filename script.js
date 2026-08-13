/* =====================================================
   NAGRIKSETU
   Main JavaScript
===================================================== */


/* ================= SCHEME DATA ================= */

const schemes = [

    {
        title: "PM-KISAN",
        icon: "🌾",
        cat: "farmer",

        desc:
            "Income support information and farmer services through the official PM-KISAN portal.",

        meta: [
            "Farmer",
            "Central Scheme"
        ],

        url:
            "https://www.pmkisan.gov.in/"
    },


    {
        title: "Kisan Credit Card",
        icon: "💳",
        cat: "farmer",

        desc:
            "Explore KCC information and agricultural credit options through official channels.",

        meta: [
            "Farmer",
            "Credit"
        ],

        url:
            "https://www.myscheme.gov.in/"
    },


    {
        title:
            "National Scholarship Portal",

        icon: "🎓",

        cat:
            "student",

        desc:
            "Discover scholarship opportunities and application information for eligible students.",

        meta:
            [
                "Student",
                "Education"
            ],

        url:
            "https://scholarships.gov.in/"
    },


    {
        title:
            "Startup India",

        icon:
            "🚀",

        cat:
            "business",

        desc:
            "Government support and information for startups, entrepreneurs and innovation.",

        meta:
            [
                "Business",
                "Startup"
            ],

        url:
            "https://www.startupindia.gov.in/"
    },


    {
        title:
            "PM SVANidhi",

        icon:
            "🛍️",

        cat:
            "business",

        desc:
            "Explore support information for street vendors through the official portal.",

        meta:
            [
                "Business",
                "Support"
            ],

        url:
            "https://pmsvanidhi.mohua.gov.in/"
    },


    {
        title:
            "Ayushman Bharat",

        icon:
            "🏥",

        cat:
            "citizen",

        desc:
            "Explore public health coverage information and eligibility through official channels.",

        meta:
            [
                "Citizen",
                "Health"
            ],

        url:
            "https://pmjay.gov.in/"
    },


    {
        title:
            "PM Awas Yojana",

        icon:
            "🏠",

        cat:
            "citizen",

        desc:
            "Housing scheme information and official service discovery.",

        meta:
            [
                "Citizen",
                "Housing"
            ],

        url:
            "https://pmaymis.gov.in/"
    },


    {
        title:
            "PM-Kisan Maandhan",

        icon:
            "👨‍🌾",

        cat:
            "farmer",

        desc:
            "Explore pension-related information for eligible small and marginal farmers.",

        meta:
            [
                "Farmer",
                "Pension"
            ],

        url:
            "https://www.myscheme.gov.in/"
    },


    {
        title:
            "Digital India Services",

        icon:
            "💻",

        cat:
            "citizen",

        desc:
            "Discover digital public services and citizen information from official portals.",

        meta:
            [
                "Citizen",
                "Digital"
            ],

        url:
            "https://www.india.gov.in/"
    }

];


/* ================= JOB DATA ================= */

const jobs = [

    {
        title:
            "SSC Recruitment",

        org:
            "Staff Selection Commission",

        qual:
            "graduate",

        badge:
            "Graduate",

        icon:
            "🏛️",

        info:
            "Central government recruitment opportunities",

        url:
            "https://ssc.gov.in/"
    },


    {
        title:
            "Railway Recruitment",

        org:
            "Indian Railways",

        qual:
            "12th",

        badge:
            "12th Pass",

        icon:
            "🚆",

        info:
            "Explore official railway recruitment notifications",

        url:
            "https://www.rrbapply.gov.in/"
    },


    {
        title:
            "UPSSSC Recruitment",

        org:
            "Uttar Pradesh Subordinate Services",

        qual:
            "12th",

        badge:
            "12th Pass",

        icon:
            "🏢",

        info:
            "State-level recruitment information for Uttar Pradesh",

        url:
            "https://upsssc.gov.in/"
    },


    {
        title:
            "UP Police Recruitment",

        org:
            "UP Police Recruitment & Promotion Board",

        qual:
            "12th",

        badge:
            "12th Pass",

        icon:
            "👮",

        info:
            "Check official recruitment notifications",

        url:
            "https://uppbpb.gov.in/"
    },


    {
        title:
            "National Career Service",

        org:
            "Ministry of Labour & Employment",

        qual:
            "all",

        badge:
            "All",

        icon:
            "💼",

        info:
            "Jobs, career counselling and employment services",

        url:
            "https://www.ncs.gov.in/"
    },


    {
        title:
            "UPSC Opportunities",

        org:
            "Union Public Service Commission",

        qual:
            "graduate",

        badge:
            "Graduate",

        icon:
            "🇮🇳",

        info:
            "Official examinations and recruitment information",

        url:
            "https://upsc.gov.in/"
    }

];


/* ================= DEADLINES ================= */

const deadlines = [

    {
        label:
            "FARMER SERVICE",

        title:
            "PM-KISAN / Farmer Services",

        date:
            "Check official portal",

        days:
            "Live information",

        url:
            "https://www.pmkisan.gov.in/"
    },


    {
        label:
            "SCHOLARSHIP",

        title:
            "National Scholarship Portal",

        date:
            "Check current deadline",

        days:
            "Verify now",

        url:
            "https://scholarships.gov.in/"
    },


    {
        label:
            "RECRUITMENT",

        title:
            "Government Job Notifications",

        date:
            "Check official notice",

        days:
            "Updated by authority",

        url:
            "https://ssc.gov.in/"
    }

];


/* ================= SHORTCUT ================= */

const $ = selector =>
    document.querySelector(selector);

const $$ = selector =>
    [...document.querySelectorAll(selector)];


/* ================= RENDER SCHEMES ================= */

function renderSchemes(filter = "all") {

    const data =
        filter === "all"
            ? schemes
            : schemes.filter(
                item => item.cat === filter
            );


    $("#schemeGrid").innerHTML =
        data.map(scheme => `

            <article class="scheme-card">

                <div class="scheme-top">

                    <span class="scheme-icon">
                        ${scheme.icon}
                    </span>

                    <span class="tag ${
                        scheme.cat === "farmer"
                            ? "green"
                            : scheme.cat === "student"
                                ? "blue"
                                : scheme.cat === "business"
                                    ? "purple"
                                    : ""
                    }">
                        ${scheme.cat.toUpperCase()}
                    </span>

                </div>


                <h3>
                    ${scheme.title}
                </h3>


                <p>
                    ${scheme.desc}
                </p>


                <div class="scheme-meta">

                    ${scheme.meta.map(
                        item =>
                            `<span>${item}</span>`
                    ).join("")}

                </div>


                <a
                    class="scheme-link"
                    href="${scheme.url}"
                    target="_blank"
                    rel="noopener"
                >
                    Official information ↗
                </a>

            </article>

        `).join("");

}


/* ================= RENDER JOBS ================= */

function renderJobs() {

    const query =
        ($("#jobSearch").value || "")
            .toLowerCase();


    const filter =
        $("#jobFilter").value;


    const data =
        jobs.filter(job => {

            const qualificationMatch =
                filter === "all" ||
                job.qual === filter ||
                job.qual === "all";


            const text =
                (
                    job.title +
                    " " +
                    job.org +
                    " " +
                    job.badge +
                    " " +
                    job.info
                ).toLowerCase();


            return (
                qualificationMatch &&
                text.includes(query)
            );

        });


    if (!data.length) {

        $("#jobsList").innerHTML = `

            <div class="scheme-card">

                <b>
                    No matching jobs found.
                </b>

                <p>
                    Try another qualification or keyword.
                </p>

            </div>

        `;

        return;
    }


    $("#jobsList").innerHTML =
        data.map(job => `

            <article class="job-row">

                <div class="job-logo">
                    ${job.icon}
                </div>


                <div>

                    <h3>
                        ${job.title}
                    </h3>

                    <p>
                        ${job.org}
                    </p>

                </div>


                <div class="job-extra">

                    <small>
                        Qualification
                    </small>

                    <br>

                    <span class="job-chip">
                        ${job.badge}
                    </span>

                </div>


                <div class="job-extra">

                    <small>
                        Type
                    </small>

                    <br>

                    <b style="font-size:10px">
                        Government
                    </b>

                </div>


                <a
                    class="btn secondary"
                    href="${job.url}"
                    target="_blank"
                    rel="noopener"
                >
                    View ↗
                </a>

            </article>

        `).join("");

}


/* ================= DEADLINES ================= */

function renderDeadlines() {

    $("#deadlineGrid").innerHTML =
        deadlines.map(item => `

            <article class="deadline-card">

                <span class="small">
                    ${item.label}
                </span>


                <h3>
                    ${item.title}
                </h3>


                <div class="deadline-date">

                    <div>

                        <strong>
                            ${item.date}
                        </strong>

                        <div class="small">
                            ${item.days}
                        </div>

                    </div>


                    <a
                        class="btn"
                        style="background:#fff;color:#102845"
                        href="${item.url}"
                        target="_blank"
                        rel="noopener"
                    >
                        Check ↗
                    </a>

                </div>

            </article>

        `).join("");

}


/* ================= TOAST ================= */

function showToast(message) {

    const toast =
        $("#toast");


    toast.textContent =
        message;


    toast.classList.add("show");


    setTimeout(
        () =>
            toast.classList.remove("show"),
        3000
    );

}


/* ================= MODAL ================= */

function openModal(html) {

    $("#modalContent").innerHTML =
        html;

    $("#modal").classList.remove(
        "hidden"
    );

}


function closeModal() {

    $("#modal").classList.add(
        "hidden"
    );

}


$$("[data-close]").forEach(
    element =>
        element.addEventListener(
            "click",
            closeModal
        )
);


/* ================= ELIGIBILITY ================= */

function eligibility() {

    openModal(`

        <span class="eyebrow">
            SMART DISCOVERY
        </span>

        <h2>
            Find opportunities for you.
        </h2>

        <p>
            Demo matching only.
            Always verify official eligibility before applying.
        </p>


        <div class="wizard-grid">

            <label>

                Who are you?

                <select id="wRole">

                    <option value="farmer">
                        Farmer
                    </option>

                    <option value="student">
                        Student
                    </option>

                    <option value="job">
                        Job Seeker
                    </option>

                    <option value="business">
                        Entrepreneur
                    </option>

                    <option value="citizen">
                        Citizen
                    </option>

                </select>

            </label>


            <label>

                Age

                <input
                    id="wAge"
                    type="number"
                    value="21"
                    min="1"
                    max="100"
                >

            </label>


            <label>

                State

                <select id="wState">

                    <option>
                        Uttar Pradesh
                    </option>

                    <option>
                        Delhi
                    </option>

                    <option>
                        Maharashtra
                    </option>

                    <option>
                        Other
                    </option>

                </select>

            </label>


            <button
                class="btn primary"
                id="findBtn"
            >
                Find My Matches →
            </button>

        </div>


        <div id="eligibilityResults"></div>

    `);


    $("#findBtn").addEventListener(
        "click",
        () => {

            const role =
                $("#wRole").value;


            let matches;


            if (role === "job") {

                matches =
                    jobs
                        .slice(0, 3)
                        .map(job => ({

                            title:
                                job.title,

                            desc:
                                job.info,

                            url:
                                job.url

                        }));

            }

            else {

                matches =
                    schemes
                        .filter(
                            scheme =>
                                scheme.cat === role ||
                                scheme.cat === "citizen"
                        )
                        .slice(0, 4);

            }


            $("#eligibilityResults").innerHTML = `

                <div class="result-list">

                    ${matches.map(
                        item => `

                            <div class="result-item">

                                <b>
                                    ${item.icon || "💼"}
                                    ${item.title}
                                </b>

                                <p>
                                    ${item.desc}
                                </p>

                                <a
                                    class="scheme-link"
                                    href="${item.url}"
                                    target="_blank"
                                >
                                    Check official details ↗
                                </a>

                            </div>

                        `
                    ).join("")}

                </div>

            `;

        }
    );

}


/* ================= COMPLAINT TRACKING ================= */

function track(id) {

    id =
        (id || "")
            .trim()
            .toUpperCase();


    if (!id) {

        $("#trackResult").innerHTML = `

            <p style="color:#c75a4b">
                Please enter a complaint ID.
            </p>

        `;

        return;
    }


    const saved =
        JSON.parse(
            localStorage.getItem(
                "nagrikComplaints"
            ) || "[]"
        );


    const complaint =
        saved.find(
            item =>
                item.id === id
        );


    const status =
        complaint?.status ||
        "In Progress";


    const title =
        complaint?.title ||
        "Streetlight not working";


    const location =
        complaint?.location ||
        "Demo location";


    const steps = [

        "Complaint Submitted",

        "Department Assigned",

        "Officer Reviewing",

        "Work In Progress",

        "Resolved"

    ];


    const current =
        status === "Resolved"
            ? 5
            : status === "Assigned"
                ? 2
                : 3;


    $("#trackResult").innerHTML = `

        <div style="font-size:11px;margin-top:12px">

            <b>
                ${id}
            </b>

            · ${title}

            <br>

            <span style="color:#667085">
                ${location}
            </span>

        </div>


        <div class="timeline">

            ${steps.map(
                (step, index) => `

                    <div class="${
                        index < current
                            ? "done"
                            : ""
                    }">

                        <b>
                            ${step}
                        </b>

                        <span>
                            ${
                                index < current
                                    ? "Completed"
                                    : "Pending"
                            }
                        </span>

                    </div>

                `
            ).join("")}

        </div>

    `;

}


/* ================= COMPLAINT SUBMIT ================= */

function submitComplaint(event) {

    event.preventDefault();


    const id =
        "NS-" +
        new Date().getFullYear() +
        "-" +
        Math.floor(
            10000 +
            Math.random() * 89999
        );


    const complaint = {

        id,

        title:
            $("#issueTitle").value,

        location:
            $("#issueLocation").value,

        status:
            "In Progress"

    };


    const all =
        JSON.parse(
            localStorage.getItem(
                "nagrikComplaints"
            ) || "[]"
        );


    all.push(complaint);


    localStorage.setItem(
        "nagrikComplaints",
        JSON.stringify(all)
    );


    $("#complaintForm").reset();


    $("#trackInput").value =
        id;


    track(id);


    showToast(
        `Complaint ${id} registered successfully!`
    );

}


/* ================= GLOBAL SEARCH ================= */

function globalSearch() {

    const query =
        (
            $("#globalSearch").value ||
            ""
        )
        .toLowerCase()
        .trim();


    if (!query) {

        $("#searchResults")
            .classList
            .add("hidden");

        return;

    }


    const all = [

        ...schemes.map(
            item => ({

                title:
                    item.title,

                type:
                    "Scheme",

                url:
                    item.url

            })
        ),


        ...jobs.map(
            item => ({

                title:
                    item.title,

                type:
                    "Job",

                url:
                    item.url

            })
        ),


        {
            title:
                "Citizen Services",

            type:
                "Service",

            url:
                "https://www.india.gov.in/"
        },


        {
            title:
                "DigiLocker",

            type:
                "Service",

            url:
                "https://www.digilocker.gov.in/"
        }

    ];


    const found =
        all
            .filter(
                item =>
                    item.title
                        .toLowerCase()
                        .includes(query)
            )
            .slice(0, 6);


    $("#searchResults").innerHTML =

        found.length

            ? found.map(
                item => `

                    <a
                        class="search-result"
                        href="${item.url}"
                        target="_blank"
                    >

                        <b>
                            ${item.title}
                        </b>

                        <span>
                            ${item.type} ↗
                        </span>

                    </a>

                `
            ).join("")

            :

            `

                <div class="search-result">

                    <b>
                        No exact result
                    </b>

                    <span>
                        Try “farmer”, “job”
                        or “scholarship”
                    </span>

                </div>

            `;


    $("#searchResults")
        .classList
        .remove("hidden");

}


/* ================= INITIALIZATION ================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderSchemes();

        renderJobs();

        renderDeadlines();


        /* SCHEME FILTER */

        $$(".filter").forEach(
            button => {

                button.addEventListener(
                    "click",
                    () => {

                        $$(".filter")
                            .forEach(
                                item =>
                                    item.classList
                                        .remove("active")
                            );


                        button.classList
                            .add("active");


                        renderSchemes(
                            button.dataset.filter
                        );

                    }
                );

            }
        );


        /* JOB SEARCH */

        $("#jobSearch")
            .addEventListener(
                "input",
                renderJobs
            );


        $("#jobFilter")
            .addEventListener(
                "change",
                renderJobs
            );


        /* COMPLAINT */

        $("#complaintForm")
            .addEventListener(
                "submit",
                submitComplaint
            );


        $("#trackBtn")
            .addEventListener(
                "click",
                () =>
                    track(
                        $("#trackInput").value
                    )
            );


        $("#trackInput")
            .addEventListener(
                "keydown",
                event => {

                    if (
                        event.key ===
                        "Enter"
                    ) {

                        event.preventDefault();

                        track(
                            $("#trackInput").value
                        );

                    }

                }
            );


        /* GLOBAL SEARCH */

        $("#globalSearch")
            .addEventListener(
                "input",
                globalSearch
            );


        $("#searchBtn")
            .addEventListener(
                "click",
                globalSearch
            );


        /* ELIGIBILITY */

        $("#eligibilityBtn")
            .addEventListener(
                "click",
                eligibility
            );


        $("#eligibilityBtn2")
            .addEventListener(
                "click",
                eligibility
            );


        /* DARK MODE */

        $("#themeBtn")
            .addEventListener(
                "click",
                () => {

                    document.body
                        .classList
                        .toggle("dark");


                    $("#themeBtn")
                        .textContent =
                        document.body
                            .classList
                            .contains("dark")
                            ? "☀"
                            : "☾";

                }
            );


        /* DASHBOARD */

        $("#profileBtn")
            .addEventListener(
                "click",
                () => {

                    openModal(`

                        <span class="eyebrow">
                            MY DASHBOARD
                        </span>

                        <h2>
                            Welcome, Citizen 👋
                        </h2>

                        <p>
                            Your personal
                            NagrikSetu activity overview.
                        </p>


                        <div
                            class="stats"
                            style="margin:18px 0"
                        >

                            <div>
                                <strong>
                                    04
                                </strong>

                                <span>
                                    Complaints
                                </span>
                            </div>


                            <div>
                                <strong>
                                    07
                                </strong>

                                <span>
                                    Applications
                                </span>
                            </div>


                            <div>
                                <strong>
                                    12
                                </strong>

                                <span>
                                    Saved
                                </span>
                            </div>


                            <div>
                                <strong>
                                    780
                                </strong>

                                <span>
                                    Civic Points
                                </span>
                            </div>

                        </div>


                        <div class="result-list">

                            <div class="result-item">

                                <b>
                                    🏆 Civic Champion
                                </b>

                                <p>
                                    Keep contributing
                                    to your community.
                                </p>

                            </div>


                            <div class="result-item">

                                <b>
                                    📌 Demo activity
                                </b>

                                <p>
                                    Your complaint and saved
                                    opportunities can be connected
                                    to a backend in the next version.
                                </p>

                            </div>

                        </div>

                    `);

                }
            );


        /* MOBILE MENU */

        $("#menuBtn")
            .addEventListener(
                "click",
                () => {

                    const nav =
                        $("#mainNav");


                    nav.style.display =
                        nav.style.display === "flex"
                            ? "none"
                            : "flex";


                    nav.style.position =
                        "absolute";


                    nav.style.top =
                        "76px";


                    nav.style.left =
                        "0";


                    nav.style.right =
                        "0";


                    nav.style.background =
                        "var(--surface)";


                    nav.style.padding =
                        "18px 7%";


                    nav.style.flexDirection =
                        "column";

                }
            );


        /* DEFAULT DEMO COMPLAINT */

        track(
            "NS-2026-10482"
        );

    }
);