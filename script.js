
// =====================================
// CRICKETNEXA - COMPLETE FUNCTIONALITY
// =====================================


// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    // Open and close mobile menu

    menuToggle.addEventListener("click", function () {

        mainNav.classList.toggle("open");

        const isOpen = mainNav.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Close menu after clicking navigation link

    const navLinks = mainNav.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mainNav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// =====================================
// 2. CURRENT YEAR IN FOOTER
// =====================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


// =====================================
// 3. SEARCH AND CATEGORY FILTERS
// =====================================

const searchInput = document.getElementById("siteSearch");

const filterButtons = document.querySelectorAll(".filter-btn");

const contentCards = document.querySelectorAll(".discover-card");

const noResults = document.getElementById("noResults");

const searchCount = document.getElementById("searchCount");


// Initially selected category

let activeFilter = "all";


// Function to filter website content

function updateContent() {

    // Check required search elements

    if (!searchInput || !noResults || !searchCount) {

        return;

    }


    // Get search text

    const searchTerm = searchInput.value
        .toLowerCase()
        .trim();


    // Count visible cards

    let visibleCards = 0;


    // Check every content card

    contentCards.forEach(function (card) {

        const category = card.dataset.category;

        const cardText = card.textContent.toLowerCase();


        // Check search match

        const matchesSearch =
            cardText.includes(searchTerm);


        // Check selected category

        const matchesCategory =
            activeFilter === "all" ||
            category === activeFilter;


        // Show or hide card

        if (matchesSearch && matchesCategory) {

            card.style.display = "";

            visibleCards++;

        } else {

            card.style.display = "none";

        }

    });


    // Display no-results message

    noResults.hidden = visibleCards !== 0;


    // Update result information

    if (visibleCards === 0) {

        searchCount.textContent =
            "No matching content found.";

    } else if (searchTerm !== "") {

        searchCount.textContent =
            "Found " + visibleCards + " matching item(s).";

    } else {

        searchCount.textContent =
            "Showing " + visibleCards + " item(s).";

    }

}


// Search input event

if (searchInput) {

    searchInput.addEventListener("input", updateContent);

}


// Category filter button events

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {


        // Remove active class from all buttons

        filterButtons.forEach(function (item) {

            item.classList.remove("active");

        });


        // Activate selected button

        button.classList.add("active");


        // Save selected category

        activeFilter = button.dataset.filter;


        // Update displayed content

        updateContent();

    });

});


// =====================================
// 4. OPTIONAL TOURNAMENT CHECKLIST COPY
// =====================================

// This feature will work only if its button
// exists in index.html.

const copyChecklistButton =
    document.getElementById("copyChecklist");

const copyStatus =
    document.getElementById("copyStatus");


const tournamentChecklist = `CricketNexa - Tournament Listing Details

1. Tournament Name:
2. City / Location:
3. Tournament Start Date:
4. Tournament End Date:
5. Tournament Format:
6. Number of Teams:
7. Prize Details:
8. Entry Fee:
9. Organizer Name:
10. Organizer Contact Number:

Please provide accurate information for verification.`;


if (copyChecklistButton && copyStatus) {

    copyChecklistButton.addEventListener(
        "click",
        async function () {

            try {

                // Modern clipboard method

                await navigator.clipboard.writeText(
                    tournamentChecklist
                );

                copyStatus.textContent =
                    "Tournament checklist copied successfully!";

            } catch (error) {

                // Fallback clipboard method

                try {

                    const temporaryText =
                        document.createElement("textarea");

                    temporaryText.value =
                        tournamentChecklist;

                    document.body.appendChild(temporaryText);

                    temporaryText.select();

                    const copied =
                        document.execCommand("copy");

                    temporaryText.remove();


                    if (copied) {

                        copyStatus.textContent =
                            "Tournament checklist copied successfully!";

                    } else {

                        copyStatus.textContent =
                            "Copy unavailable. Please try another browser.";

                    }

                } catch (fallbackError) {

                    copyStatus.textContent =
                        "Unable to copy checklist.";

                }

            }

        }
    );

}


// =====================================
// 5. INITIAL WEBSITE SETUP
// =====================================

// Display all content initially

updateContent();


// =====================================
// 6. WEBSITE CONSOLE MESSAGE
// =====================================

console.log(
    "CricketNexa website loaded successfully!"
);

console.log(
    "Search, filters and navigation initialized."
);
