/* ==========================================================================
   VIP Voucher Redemption & Community Testimonial Feed Module
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function() {
    
    // hardcoded list of skins + their voucher codes for now, since we don't have a backend
    // this needs to match whatever Hok Mun generates in catalog.js or redemption breaks
    var localCatalogData = [
        { name: "Prime Classic", image: "assets/images/catalog/prime-classic.png", voucherCode: "VALO-PRME-CLSC-11X" },
        { name: "Oni Shorty", image: "assets/images/catalog/oni-shorty.png", voucherCode: "VALO-ONII-SHRT-22B" },
        { name: "Glitchpop Classic", image: "assets/images/catalog/glitchpop-classic.png", voucherCode: "VALO-GLTCH-CLSC-22A" },
        { name: "RGX 11z Pro Classic", image: "assets/images/catalog/rgx-classic.png", voucherCode: "VALO-RGXX-CLSC-33B" },
        { name: "Magepunk Ghost", image: "assets/images/catalog/magepunk-ghost.png", voucherCode: "VALO-MAGE-GHST-44Y" },
        { name: "Reaver Ghost", image: "assets/images/catalog/reaver-ghost.png", voucherCode: "VALO-REAV-GHST-55Q" },
        { name: "Reaver Bandit", image: "assets/images/catalog/reaver-bandit.png", voucherCode: "VALO-REAV-BNDT-22B" },
        { name: "Rogue Bandit", image: "assets/images/catalog/rogue-bandit.png", voucherCode: "VALO-ROGU-BNDT-10F" },
        { name: "Reaver Sheriff", image: "assets/images/catalog/reaver-sheriff.png", voucherCode: "VALO-REAV-SHRF-66Z" },
        { name: "Neo Frontier Sheriff", image: "assets/images/catalog/neo-sheriff.png", voucherCode: "VALO-NEOF-SHRF-77W" },
        { name: "Prime Vandal", image: "assets/images/catalog/prime-vandal.png", voucherCode: "VALO-PRME-VNDL-88X" },
        { name: "Reaver Vandal", image: "assets/images/catalog/reaver-vandal.png", voucherCode: "VALO-REAV-VNDL-99M" },
        { name: "Elderflame Vandal", image: "assets/images/catalog/elderflame-vandal.png", voucherCode: "VALO-ELDR-VNDL-10F" },
        { name: "Ion Phantom", image: "assets/images/catalog/ion-phantom.png", voucherCode: "VALO-IONN-PHTM-11B" },
        { name: "Reaver Phantom", image: "assets/images/catalog/reaver-phantom.png", voucherCode: "VALO-REAV-PHTM-12P" },
        { name: "Sovereign Marshal", image: "assets/images/catalog/sovereign-marshal.png", voucherCode: "VALO-SOVR-MRSH-13K" },
        { name: "Phaseguard Outlaw", image: "assets/images/catalog/phaseguard-outlaw.png", voucherCode: "VALO-PHSG-OUTL-14Q" },
        { name: "Ion Operator", image: "assets/images/catalog/ion-operator.png", voucherCode: "VALO-IONN-OPTR-15Z" },
        { name: "RGX 11z Pro Blade", image: "assets/images/catalog/rgx-blade.png", voucherCode: "VALO-RGXX-BLDE-16M" },
        { name: "Reaver Karambit", image: "assets/images/catalog/reaver-karambit.png", voucherCode: "VALO-REAV-KRMB-17Y" },
        { name: "Magepunk Ares", image: "assets/images/catalog/magepunk-ares.png", voucherCode: "VALO-MGPK-ARES-22B" },
        { name: "Reaver Odin", image: "assets/images/catalog/reaver-odin.png", voucherCode: "VALO-REAV-ODIN-22B" },
        { name: "Neo Frontier Odin", image: "assets/images/catalog/neo-odin.png", voucherCode: "VALO-NEOF-ODIN-22B" }
    ];

    // Node target trackers
    var voucherForm = document.getElementById("voucher-form");
    var voucherInput = document.getElementById("voucher-input");
    var statusMessage = document.getElementById("status-message");

    var redemptionModal = document.getElementById("redemption-modal");
    var closeModalBtn = document.getElementById("close-redeem-modal");
    var confirmClaimBtn = document.getElementById("confirm-claim-btn");
    var redeemedSkinImg = document.getElementById("redeemed-skin-img");
    var redeemedSkinTitle = document.getElementById("redeemed-skin-title");
    var claimToastTxt = document.getElementById("claim-toast-txt");

    var reviewForm = document.getElementById("review-form");
    var reviewFeedContainer = document.getElementById("review-feed-container");
    var reviewerNameInput = document.getElementById("reviewer-name");

    /* ==========================================================================
       1. AUTH STATE CHECK & AUTOMATIC FIELD LOCKING
       ========================================================================== */
    // pulling whoever's logged in from sessionStorage (set by Miguel's login page)
    // checking both keys just in case the naming was inconsistent between our pages 
    var currentLoggedInUser = sessionStorage.getItem('username') || sessionStorage.getItem('valoshop_username');
    var isUserAuthenticated = sessionStorage.getItem('isLoggedIn') === 'true';

    if (isUserAuthenticated && currentLoggedInUser) {
        // if they're logged in, auto-fill their name and lock the field
        // so people can't post a review pretending to be someone else
        reviewerNameInput.value = currentLoggedInUser;
        reviewerNameInput.setAttribute("readonly", "true"); // Locks field to avoid manual editing
        reviewerNameInput.style.opacity = "0.6";
        reviewerNameInput.style.cursor = "not-allowed";
    } else {
        reviewerNameInput.placeholder = "Log in to post a testimonial";
    }

    /* ==========================================================================
       2. MODAL INTERACTION CONTROL SETUP (Bound immediately to avoid bugs)
       ========================================================================== */
    function hideModal() {
        redemptionModal.classList.remove("open-modal");
    }

    if (closeModalBtn) closeModalBtn.addEventListener("click", hideModal);
    if (confirmClaimBtn) confirmClaimBtn.addEventListener("click", hideModal);
    
    window.addEventListener("click", function(e) {
        if (e.target === redemptionModal) hideModal();
    });

    /* ==========================================================================
       3. VIP CODE VERIFICATION PIPELINE
       ========================================================================== */
    if (voucherForm) {
        voucherForm.addEventListener("submit", function(e) {
            e.preventDefault();
            
            // block redemption completely if not logged in, don't even bother checking the code
            if (!isUserAuthenticated || !currentLoggedInUser) {
                alert("Access Denied: You must be logged into a verified Valoshop account to redeem voucher assets.");
                voucherInput.value = "";
                statusMessage.classList.add("hidden");
                return;
            }
            
            // trim + uppercase so it doesn't matter if they type lowercase or add extra spaces
            var enteredCode = voucherInput.value.trim().toUpperCase();
            
            statusMessage.className = "status-box processing";
            statusMessage.textContent = "Authenticating secure cryptographic key...";
            statusMessage.classList.remove("hidden");

            if (!enteredCode) return;

            var matchedSkin = null;
            // just looping through and checking for an exact match - fine for this many items,
            // would need something smarter if the catalogue ever gets huge
            for (var i = 0; i < localCatalogData.length; i++) {
                if (localCatalogData[i].voucherCode === enteredCode) {
                    matchedSkin = localCatalogData[i];
                    break;
                }
            }

            // fake delay so it feels like it's actually verifying something instead of instant 
            setTimeout(function() {
                if (matchedSkin) {
                    statusMessage.classList.add("hidden");
                    
                    redeemedSkinTitle.textContent = matchedSkin.name;
                    redeemedSkinImg.src = matchedSkin.image;
                    redeemedSkinImg.alt = matchedSkin.name;
                    claimToastTxt.textContent = "Asset '" + matchedSkin.name + "' bound to Riot ID successfully.";

                    redemptionModal.classList.add("open-modal");
                    voucherInput.value = ""; 
                } else {
                    statusMessage.className = "status-box error";
                    statusMessage.textContent = "Authentication Failed: Invalid or compromised voucher key.";
                }
            }, 1200); 
        });
    }

    /* ==========================================================================
       4. ELITE TESTIMONIAL DISPLAY LOGIC BLOCK
       ========================================================================== */
       // seeding a few reviews so the feed isn't empty on first load
    var defaultReviews = [
        { name: "TenZ#NA1", rating: 5, comment: "The acquisition process is flawless. Secured my Reaver Vandal immediately." },
        { name: "Kyedae#VALO", rating: 5, comment: "Exceptional interface. The Prime Classic asset was authenticated securely and efficiently." },
        { name: "Sacy#BR", rating: 4, comment: "Standard verification time, but the asset quality is unmatched. Recommended." }
    ];

    // builds the ★★★★☆ style string based on the rating number
    function generateStars(ratingNumber) {
        var stars = "";
        for (var i = 1; i <= 5; i++) {
            stars += (i <= ratingNumber) ? "★" : "☆";
        }
        return stars;
    }

    // builds one review card and either sticks it at the top (new reviews) or bottom (defaults)
    function renderReviewCard(reviewData, prepend) {
        var card = document.createElement("div");
        card.className = "review-feed-card";

        var header = document.createElement("div");
        header.className = "review-card-header";

        var tag = document.createElement("span");
        tag.className = "reviewer-tag";
        tag.textContent = reviewData.name;

        var stars = document.createElement("span");
        stars.className = "review-stars";
        stars.textContent = generateStars(reviewData.rating);

        header.appendChild(tag);
        header.appendChild(stars);

        var comment = document.createElement("p");
        comment.className = "review-comment-body";
        comment.textContent = reviewData.comment;

        card.appendChild(header);
        card.appendChild(comment);

        if (prepend) {
            reviewFeedContainer.prepend(card);
        } else {
            reviewFeedContainer.appendChild(card);
        }
    }

    // Render original reviews safely
    if (reviewFeedContainer) {
        defaultReviews.forEach(function(item) {
            renderReviewCard(item, false);
        });
    }

    // New review submission validation check pipeline
    if (reviewForm) {
        reviewForm.addEventListener("submit", function(e) {
            e.preventDefault();

            // same as redemption - no account, no review
            if (!isUserAuthenticated || !currentLoggedInUser) {
                alert("Permission Denied: You must be logged into your verified account to publish testimonials.");
                return;
            }

            var nameInput = reviewerNameInput.value.trim();
            var ratingInput = parseInt(document.getElementById("reviewer-rating").value, 10);
            var commentInput = document.getElementById("reviewer-comment").value.trim();

            // double-checking the name field actually matches the logged-in session,
            // just in case someone messes with the readonly attribute in devtools 
            if (nameInput !== currentLoggedInUser) {
                alert("Validation Mismatch: Testimonial submission identity does not match current session state.");
                return;
            }

            if (nameInput && commentInput) {
                var newReview = {
                    name: nameInput,
                    rating: ratingInput,
                    comment: commentInput
                };

                renderReviewCard(newReview, true);
                
                // Clear inputs but preserve the uneditable locked active username
                document.getElementById("reviewer-comment").value = "";
                document.getElementById("reviewer-rating").selectedIndex = 0;
            }
        });
    }
});