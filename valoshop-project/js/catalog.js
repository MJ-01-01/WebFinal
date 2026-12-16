/* Valoshop Catalogue */

// Weapon catalog data array tracking items, category parameters, and in-game price (VP)
var skinCatalog = [
    {
        id: "SKIN-001",
        name: "Prime Classic",
        category: "pistol",
        model: "classic",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/prime-classic.png",
        videoPreview: "assets/videos/catalog/prime-classic.mp4",
        voucherCode: "VALO-PRME-CLSC-11X"
    },
    {
        id: "SKIN-002",
        name: "Oni Shorty",
        category: "pistol",
        model: "shorty",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/oni-shorty.png",
        videoPreview: "assets/videos/catalog/oni-shorty.mp4",
        voucherCode: "VALO-ONII-SHRT-22B"
    },
    {
        id: "SKIN-003",
        name: "Glitchpop Classic",
        category: "pistol",
        model: "classic",
        rarity: "exclusive",
        originalPrice: 2175,
        discountPrice: 1957,
        image: "assets/images/catalog/glitchpop-classic.png",
        videoPreview: "assets/videos/catalog/glitchpop-classic.mp4",
        voucherCode: "VALO-GLTCH-CLSC-22A"
    },
    {
        id: "SKIN-004",
        name: "RGX 11z Pro Classic",
        category: "pistol",
        model: "classic",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/rgx-classic.png",
        videoPreview: "assets/videos/catalog/rgx-classic.mp4",
        voucherCode: "VALO-RGXX-CLSC-33B"
    },
    {
        id: "SKIN-005",
        name: "Magepunk Ghost",
        category: "pistol",
        model: "ghost",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/magepunk-ghost.png",
        videoPreview: "assets/videos/catalog/magepunk-ghost.mp4",
        voucherCode: "VALO-MAGE-GHST-44Y"
    },
    {
        id: "SKIN-006",
        name: "Reaver Ghost",
        category: "pistol",
        model: "ghost",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/reaver-ghost.png",
        videoPreview: "assets/videos/catalog/reaver-ghost.mp4",
        voucherCode: "VALO-REAV-GHST-55Q"
    },
    {
        id: "SKIN-007",
        name: "Reaver Bandit",
        category: "pistol",
        model: "bandit",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/reaver-bandit.png",
        videoPreview: "assets/videos/catalog/reaver-bandit.mp4",
        voucherCode: "VALO-REAV-BNDT-22B"
    },
    {
        id: "SKIN-008",
        name: "Rogue Bandit",
        category: "pistol",
        model: "bandit",
        rarity: "ultra",
        originalPrice: 2475,
        discountPrice: 2227,
        image: "assets/images/catalog/rogue-bandit.png",
        videoPreview: "assets/videos/catalog/rogue-bandit.mp4",
        voucherCode: "VALO-ROGU-BNDT-10F"
    },
    {
        id: "SKIN-009",
        name: "Reaver Sheriff",
        category: "pistol",
        model: "sheriff",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/reaver-sheriff.png",
        videoPreview: "assets/videos/catalog/reaver-sheriff.mp4",
        voucherCode: "VALO-REAV-SHRF-66Z"
    },
    {
        id: "SKIN-010",
        name: "Neo Frontier Sheriff",
        category: "pistol",
        model: "sheriff",
        rarity: "exclusive",
        originalPrice: 2175,
        discountPrice: 1957,
        image: "assets/images/catalog/neo-sheriff.png",
        videoPreview: "assets/videos/catalog/neo-sheriff.mp4",
        voucherCode: "VALO-NEOF-SHRF-77W"
    },
    {
        id: "SKIN-011",
        name: "Prime Vandal",
        category: "rifle",
        model: "vandal",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/prime-vandal.png",
        videoPreview: "assets/videos/catalog/prime-vandal.mp4",
        voucherCode: "VALO-PRME-VNDL-88X"
    },
    {
        id: "SKIN-012",
        name: "Reaver Vandal",
        category: "rifle",
        model: "vandal",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/reaver-vandal.png",
        videoPreview: "assets/videos/catalog/reaver-vandal.mp4",
        voucherCode: "VALO-REAV-VNDL-99M"
    },
    {
        id: "SKIN-013",
        name: "Elderflame Vandal",
        category: "rifle",
        model: "vandal",
        rarity: "ultra",
        originalPrice: 2475,
        discountPrice: 2227,
        image: "assets/images/catalog/elderflame-vandal.png",
        videoPreview: "assets/videos/catalog/elderflame-vandal.mp4",
        voucherCode: "VALO-ELDR-VNDL-10F"
    },
    {
        id: "SKIN-014",
        name: "Ion Phantom",
        category: "rifle",
        model: "phantom",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/ion-phantom.png",
        videoPreview: "assets/videos/catalog/ion-phantom.mp4",
        voucherCode: "VALO-IONN-PHTM-11B"
    },
    {
        id: "SKIN-015",
        name: "Reaver Phantom",
        category: "rifle",
        model: "phantom",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/reaver-phantom.png",
        videoPreview: "assets/videos/catalog/reaver-phantom.mp4",
        voucherCode: "VALO-REAV-PHTM-12P"
    },
    {
        id: "SKIN-016",
        name: "Sovereign Marshal",
        category: "sniper",
        model: "marshal",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/sovereign-marshal.png",
        videoPreview: "assets/videos/catalog/sovereign-marshal.mp4",
        voucherCode: "VALO-SOVR-MRSH-13K"
    },
    {
        id: "SKIN-017",
        name: "Phaseguard Outlaw",
        category: "sniper",
        model: "outlaw",
        rarity: "ultra",
        originalPrice: 2475,
        discountPrice: 2227,
        image: "assets/images/catalog/phaseguard-outlaw.png",
        videoPreview: "assets/videos/catalog/phaseguard-outlaw.mp4",
        voucherCode: "VALO-PHSG-OUTL-14Q"
    },
    {
        id: "SKIN-018",
        name: "Ion Operator",
        category: "sniper",
        model: "operator",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/ion-operator.png",
        videoPreview: "assets/videos/catalog/ion-operator.mp4",
        voucherCode: "VALO-IONN-OPTR-15Z"
    },
    {
        id: "SKIN-019",
        name: "RGX 11z Pro Blade",
        category: "melee",
        model: "knife",
        rarity: "exclusive",
        originalPrice: 4350,
        discountPrice: 3915,
        image: "assets/images/catalog/rgx-blade.png",
        videoPreview: "assets/videos/catalog/rgx-blade.mp4",
        voucherCode: "VALO-RGXX-BLDE-16M"
    },
    {
        id: "SKIN-020",
        name: "Reaver Karambit",
        category: "melee",
        model: "knife",
        rarity: "exclusive",
        originalPrice: 4350,
        discountPrice: 3915,
        image: "assets/images/catalog/reaver-karambit.png",
        videoPreview: "assets/videos/catalog/reaver-karambit.mp4",
        voucherCode: "VALO-REAV-KRMB-17Y"
    },
    {
        id: "SKIN-021",
        name: "Magepunk Ares",
        category: "machinegun",
        model: "ares",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/magepunk-ares.png",
        videoPreview: "assets/videos/catalog/magepunk-ares.mp4",
        voucherCode: "VALO-MGPK-ARES-22B"
    },
    {
        id: "SKIN-022",
        name: "Reaver Odin",
        category: "machinegun",
        model: "odin",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/reaver-odin.png",
        videoPreview: "assets/videos/catalog/reaver-odin.mp4",
        voucherCode: "VALO-REAV-ODIN-22B"
    },
    {
        id: "SKIN-023",
        name: "Neo Frontier Odin",
        category: "machinegun",
        model: "odin",
        rarity: "premium",
        originalPrice: 1775,
        discountPrice: 1595,
        image: "assets/images/catalog/neo-odin.png",
        videoPreview: "assets/videos/catalog/neo-odin.mp4",
        voucherCode: "VALO-NEOF-ODIN-22B"
    }
];

// Cross-page filter
var subCategoryMapping = {
    "all": [],
    "pistol": ["classic", "shorty", "ghost", "bandit", "sheriff"],
    "rifle": ["vandal", "phantom"],
    "sniper": ["marshal", "outlaw", "operator"],
    "machinegun": ["ares", "odin"],
    "melee": ["knife"]
};

// Capturing reference layout from DOM
var gridContainer = document.getElementById("catalog-grid");
var searchInput = document.getElementById("skin-search");
var sortSelect = document.getElementById("catalog-sort");
var parentFilters = document.querySelectorAll("#category-filters .filter-btn");
var childFilterContainer = document.getElementById("model-filters");

// Capturing modal interface pointer
var purchaseModal = document.getElementById("purchase-modal");
var modalSkinName = document.getElementById("modal-skin-name");
var voucherCodeText = document.getElementById("voucher-code-text");
var closeModalBtn = document.getElementById("close-modal");
var copyVoucherBtn = document.getElementById("copy-voucher-btn");
var copyToastMsg = document.getElementById("copy-toast-msg");

// Runtime filter parameters tracking
var activeParentCategory = "all";
var activeChildModel = "all";

// Loop function to convert arrays 
function renderCatalogue(items) {
    gridContainer.innerHTML = ""; 
    
    // Fallback UI tracking loop for zero matches outputs
    if (items.length === 0) {
        gridContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--valo-muted); padding: 40px 0;">No matching weapon skins found matching your filter parameters.</p>';
        return;
    }

    // Creating cards 
    items.forEach(function(skin) {
        var cardHTML = '';
        cardHTML += '<article class="weapon-card" ';
        cardHTML += 'onmouseenter="playPreview(this)" '; 
        cardHTML += 'onmouseleave="pausePreview(this)">';
        cardHTML += '<span class="card-rarity-badge ' + skin.rarity + '">' + skin.rarity + '</span>';
        cardHTML += '<div class="weapon-image-frame">';
        cardHTML += '<img src="' + skin.image + '" alt="' + skin.name + ' asset" class="catalog-skin-img">';
        cardHTML += '<video src="' + skin.videoPreview + '" loop muted playsinline class="catalog-skin-vid" style="display:none; max-width:90%; max-height:100%; object-fit:contain;"></video>';
        cardHTML += '</div>';
        cardHTML += '<div class="weapon-info-block">';
        cardHTML += '<h3>' + skin.name + '</h3>';
        cardHTML += '<div class="price-matrix">';
        cardHTML += '<span class="original-price">VP ' + skin.originalPrice + '</span> ';
        cardHTML += '<span class="discounted-price">VP ' + skin.discountPrice + '</span>';
        cardHTML += '</div>';
        cardHTML += '<button class="purchase-action-btn" onclick="triggerCheckoutFlow(\'' + skin.id + '\')">Purchase Code</button>';
        cardHTML += '</div>';
        cardHTML += '</article>';
        
        gridContainer.innerHTML += cardHTML;
    });
}

// Hover event callbacks (static images to loop preview videos)
function playPreview(cardElement) {
    var img = cardElement.querySelector(".catalog-skin-img");
    var vid = cardElement.querySelector(".catalog-skin-vid");
    if (vid) {
        img.style.display = "none"; 
        vid.style.display = "block"; 
        vid.play(); 
    }
}

function pausePreview(cardElement) {
    var img = cardElement.querySelector(".catalog-skin-img");
    var vid = cardElement.querySelector(".catalog-skin-vid");
    if (vid) {
        vid.pause(); 
        vid.currentTime = 0; 
        vid.style.display = "none"; 
        img.style.display = "block"; 
    }
}

// Handles keyword updates, inputs matching, and sorting logic loops
function filterSearchSortEngine() {
    var searchKeyword = searchInput.value.toLowerCase().trim();
    var activeSortRule = sortSelect.value;

    // Filter loops across parent category, subcategory and text string
    var calculatedItems = skinCatalog.filter(function(skin) {
        var matchesParent = (activeParentCategory === "all" || skin.category === activeParentCategory);
        var matchesChild = (activeChildModel === "all" || skin.model === activeChildModel);
        var matchesKeyword = skin.name.toLowerCase().indexOf(searchKeyword) !== -1;
        return matchesParent && matchesChild && matchesKeyword;
    });

    // sorting parameters arrays
    if (activeSortRule === "price-low") {
        calculatedItems.sort(function(a, b) { return a.discountPrice - b.discountPrice; });
    } else if (activeSortRule === "price-high") {
        calculatedItems.sort(function(a, b) { return b.discountPrice - a.discountPrice; });
    } else if (activeSortRule === "name-az") {
        calculatedItems.sort(function(a, b) { return a.name.localeCompare(b.name); });
    } else if (activeSortRule === "name-za") {
        calculatedItems.sort(function(a, b) { return b.name.localeCompare(a.name); });
    }

    renderCatalogue(calculatedItems);
}

// loop structuring secondary subcategory button tracks below main filters
function buildChildFilters(parentCategory) {
    childFilterContainer.innerHTML = ""; 
    var subModels = subCategoryMapping[parentCategory];

    // Exit if selected parent tier has no child arrays
    if (!subModels || subModels.length === 0) {
        childFilterContainer.style.display = "none";
        return;
    }

    childFilterContainer.style.display = "flex"; 
    
    // reset fallback subcategory button element
    var allBtn = document.createElement("button");
    allBtn.className = "filter-btn active";
    allBtn.textContent = "All " + parentCategory.charAt(0).toUpperCase() + parentCategory.slice(1) + "s";
    allBtn.addEventListener("click", function(e) {
        var siblings = childFilterContainer.querySelectorAll(".filter-btn");
        siblings.forEach(function(b) { b.classList.remove("active"); });
        e.target.classList.add("active");
        activeChildModel = "all";
        filterSearchSortEngine();
    });
    childFilterContainer.appendChild(allBtn);

    // loop weapon array to generate child buttons parameters 
    subModels.forEach(function(modelName) {
        var btn = document.createElement("button");
        btn.className = "filter-btn";
        btn.textContent = modelName.charAt(0).toUpperCase() + modelName.slice(1);
        
        btn.addEventListener("click", function(e) {
            var siblings = childFilterContainer.querySelectorAll(".filter-btn");
            siblings.forEach(function(b) { b.classList.remove("active"); });
            e.target.classList.add("active");
            
            activeChildModel = modelName;
            filterSearchSortEngine();
        });
        
        childFilterContainer.appendChild(btn);
    });
}

// Hooking functional callbacks down to structural user input interfaces
searchInput.addEventListener("input", filterSearchSortEngine);
sortSelect.addEventListener("change", filterSearchSortEngine);

parentFilters.forEach(function(btn) {
    btn.addEventListener("click", function(e) {
        parentFilters.forEach(function(b) { b.classList.remove("active"); });
        e.target.classList.add("active");
        
        var elementId = e.target.id;
        
        // Manual identity mapping, parsing string ids out into backend parameters variables
        if (elementId === "filter-all") { activeParentCategory = "all"; } 
        else if (elementId === "filter-pistol") { activeParentCategory = "pistol"; } 
        else if (elementId === "filter-rifle") { activeParentCategory = "rifle"; } 
        else if (elementId === "filter-sniper") { activeParentCategory = "sniper"; } 
        else if (elementId === "filter-machinegun") { activeParentCategory = "machinegun"; }
        else if (elementId === "filter-melee") { activeParentCategory = "melee"; }
        
        activeChildModel = "all"; 
        buildChildFilters(activeParentCategory);
        filterSearchSortEngine();
    });
});

// Authentication, to verify active user state before generating voucher code
function triggerCheckoutFlow(skinId) {
    var isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';

    if (!isLoggedIn) {
        alert("Authentication required. Please log in to your Valoshop account to proceed with the purchase.");
        return;
    }

    // Matching loops, searching for corresponding database 
    var targetedSkin = null;
    for (var i = 0; i < skinCatalog.length; i++) {
        if (skinCatalog[i].id === skinId) {
            targetedSkin = skinCatalog[i];
            break;
        }
    }
    
    // Adding values onto active voucher code
    if (targetedSkin) {
        modalSkinName.textContent = targetedSkin.name;
        voucherCodeText.textContent = targetedSkin.voucherCode;
        copyToastMsg.textContent = "";
        
        // Reset dynamic visibility shortcuts until active checkout confirmations trigger
        document.getElementById("redeem-shortcut-block").style.display = "none";
        purchaseModal.classList.add("open-modal");
    }
}

// Close modal
closeModalBtn.addEventListener("click", function() { purchaseModal.classList.remove("open-modal"); });
window.addEventListener("click", function(e) { if (e.target === purchaseModal) purchaseModal.classList.remove("open-modal"); });

// Copy to clipboard function
    copyVoucherBtn.addEventListener("click", function() {
    var code = voucherCodeText.textContent;
    
    var inputElement = document.createElement("input");
    inputElement.setAttribute("value", code);
    document.body.appendChild(inputElement);
    inputElement.select();
    
    document.execCommand("copy");
    document.body.removeChild(inputElement);
    
    copyToastMsg.textContent = "Copied code to clipboard successfully!";
    
    // Post action visibility
    document.getElementById("redeem-shortcut-block").style.display = "block";
});

// Automated URL parameter 
var urlParams = new URLSearchParams(window.location.search);
var automaticSearchQuery = urlParams.get('search');

if (automaticSearchQuery) {
    // Add query directly onto target node input
    searchInput.value = automaticSearchQuery;
    filterSearchSortEngine();
} else {
    // Standard initial default loop 
    renderCatalogue(skinCatalog);
}