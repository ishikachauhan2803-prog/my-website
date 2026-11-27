
document.addEventListener("DOMContentLoaded", () => {
    // =========================================
    // 1. HTML ELEMENTS
    // =========================================

    const startSelect = document.getElementById("start");
    const destinationSelect = document.getElementById("destination");
    const findButton = document.getElementById("findRoute");
    const routeResult = document.getElementById("routeResult");

    const mapCanvas = document.getElementById("mapCanvas");
    const mapInstructions = document.querySelectorAll("#mapInstructions");
    const currentFloorNames = document.querySelectorAll("#currentFloorName");
    const mapTitles = document.querySelectorAll("#mapTitle");

    const languageSelect = document.getElementById("languageSelect");
    const floorButtons = document.querySelectorAll(".floor-btn");
    const floorCards = document.querySelectorAll(".floor-card");

    const zoomIn = document.getElementById("zoomIn");
    const zoomOut = document.getElementById("zoomOut");
    const resetZoom = document.getElementById("resetZoom");

    let currentLanguage = "en";
    let currentRoute = [];
    let currentDistance = null;
    let selectedFloor = "G";
    let zoomLevel = 1;
    let allLocations = [];

    // =========================================
    // 2. WEBSITE TRANSLATIONS
    // =========================================

    const translations = {
        en: {
            home: "Home",
            departments: "Departments",
            navigation: "Navigation",
            about: "About",
            findWay: "Find Your Way",

            heroTag: "SMART HOSPITAL NAVIGATION",
            heroHeading: "Every Step Towards Better Care.",
            heroDescription: "Navigate Aarogya Multispeciality Hospital easily. Find departments, facilities and the shortest route to your destination.",
            startNavigation: "Start Navigation →",
            hospitalFloors: "Hospital Floors",
            facilities: "Facilities",
            emergencyCare: "Emergency Care",
            yourHospital: "Your Hospital",
            systemOnline: "● Navigation System Online",

            quickTitle: "Where do you want to go?",
            quickDescription: "Choose your destination to get started.",
            quickDepartments: "Departments",
            quickDepartmentsDesc: "Find medical departments",
            quickEmergency: "Emergency",
            quickEmergencyDesc: "Locate emergency services",
            quickPharmacy: "Pharmacy",
            quickPharmacyDesc: "Find the pharmacy",
            quickLab: "Laboratory",
            quickLabDesc: "Locate diagnostic facilities",

            personalGuide: "YOUR PERSONAL GUIDE",
            findDestination: "Find Your Destination",
            navigationDescription: "Choose your current location and destination.",
            startingLocation: "Starting Location",
            chooseDestination: "Choose Destination",
            mainEntrance: "Main Entrance",
            mainReception: "Main Reception",
            selectDepartment: "Select a department",
            find: "Find Shortest Route →",
            routePlaceholder: "Your navigation instructions will appear here.",

            visualWayfinding: "VISUAL WAYFINDING",
            mapHeading: "Explore Your Hospital Map",
            mapTitle: "Hospital Navigation Map",
            mapDescription: "View hospital floors and follow your selected navigation route.",
            floorPlan: "Hospital Navigation Map",
            currentFloor: "Ground Floor",
            ground: "Ground",
            floor1: "Floor 1",
            floor2: "Floor 2",
            floor3: "Floor 3",

            selectedRoute: "🔵 Selected Route",
            yourLocation: "🟢 Your Location",
            mapDepartments: "🟠 Departments",
            departmentsLegend: "🟠 Departments",
            mapLift: "🟣 Lift",
            liftLegend: "🟣 Lift",
            exploreMap: "Explore Map",

            selectFloor: "Select a destination and find a route to see it here.",
            routeSteps: "Route Steps",
            mainCorridor: "MAIN CORRIDOR",
            routeFound: "Your Route is Ready!",
            distance: "Estimated distance",
            routeNote: "Follow the highlighted route on the hospital floor map.",
            noRoute: "Please select your destination first.",
            sameLocation: "You are already at your destination!",
            loading: "Finding your route...",
            error: "Unable to find route. Please try again.",
            invalidLocation: "Invalid location.",
            noRouteAvailable: "No route available.",
            units: "illustrative units",

            hospitalDirectory: "HOSPITAL DIRECTORY",
            directoryTag: "HOSPITAL DIRECTORY",
            exploreFloors: "Explore Hospital Floors",
            directoryTitle: "Explore Hospital Floors",
            floorDescription: "Know what is available on each floor.",
            directoryDescription: "Know what is available on each floor.",

            groundTitle: "Ground Floor",
            groundDescription: "Reception, Emergency, Pharmacy and Billing.",
            groundDesc: "Reception, Emergency, Pharmacy and Billing.",

            firstTitle: "First Floor",
            firstDescription: "Cardiology, Neurology and OPD.",
            firstDesc: "Cardiology, Neurology and OPD.",

            secondTitle: "Second Floor",
            secondDescription: "Radiology, X-Ray, MRI and Pathology.",
            secondDesc: "Radiology, X-Ray, MRI and Pathology.",

            thirdTitle: "Third Floor",
            thirdDescription: "ICU, General Ward, Private Rooms and OT.",
            thirdDesc: "ICU, General Ward, Private Rooms and OT.",

            aboutTitle: "Healthcare Navigation Made Simple.",
            aboutDescription: "NAVIGO is a smart hospital navigation platform designed to help visitors locate departments and navigate hospital facilities with ease.",
            footerTagline: "Smart Navigation. Better Hospital Experience.",
            footerCopyright: "Demonstration Project | Aarogya Multispeciality Hospital"
        },

        hi: {
            home: "होम",
            departments: "विभाग",
            navigation: "नेविगेशन",
            about: "हमारे बारे में",
            findWay: "अपना रास्ता खोजें",

            heroTag: "स्मार्ट अस्पताल नेविगेशन",
            heroHeading: "बेहतर इलाज की ओर हर कदम।",
            heroDescription: "आरोग्य मल्टीस्पेशलिटी अस्पताल में आसानी से रास्ता खोजें। विभागों और सुविधाओं का पता लगाएं।",
            startNavigation: "नेविगेशन शुरू करें →",
            hospitalFloors: "अस्पताल की मंजिलें",
            facilities: "सुविधाएं",
            emergencyCare: "आपातकालीन सेवा",
            yourHospital: "आपका अस्पताल",
            systemOnline: "● नेविगेशन सिस्टम चालू है",

            quickTitle: "आप कहाँ जाना चाहते हैं?",
            quickDescription: "शुरू करने के लिए अपना स्थान चुनें।",
            quickDepartments: "विभाग",
            quickDepartmentsDesc: "चिकित्सा विभाग खोजें",
            quickEmergency: "आपातकालीन सेवा",
            quickEmergencyDesc: "आपातकालीन सेवाओं का पता लगाएं",
            quickPharmacy: "फार्मेसी",
            quickPharmacyDesc: "दवाखाना खोजें",
            quickLab: "प्रयोगशाला",
            quickLabDesc: "जांच केंद्र खोजें",

            personalGuide: "आपका व्यक्तिगत मार्गदर्शक",
            findDestination: "अपना गंतव्य खोजें",
            navigationDescription: "अपना वर्तमान स्थान और गंतव्य चुनें।",
            startingLocation: "शुरुआती स्थान",
            chooseDestination: "गंतव्य चुनें",
            mainEntrance: "मुख्य प्रवेश द्वार",
            mainReception: "मुख्य रिसेप्शन",
            selectDepartment: "विभाग चुनें",
            find: "सबसे छोटा रास्ता खोजें →",
            routePlaceholder: "आपके रास्ते की जानकारी यहाँ दिखाई देगी।",

            visualWayfinding: "दृश्य मार्गदर्शन",
            mapHeading: "अस्पताल का नक्शा देखें",
            mapTitle: "अस्पताल नेविगेशन नक्शा",
            mapDescription: "अस्पताल की मंजिलें देखें और चुने हुए रास्ते का अनुसरण करें।",
            floorPlan: "अस्पताल नेविगेशन नक्शा",
            currentFloor: "भूतल",
            ground: "भूतल",
            floor1: "पहली मंजिल",
            floor2: "दूसरी मंजिल",
            floor3: "तीसरी मंजिल",

            selectedRoute: "🔵 चुना हुआ रास्ता",
            yourLocation: "🟢 आपका स्थान",
            mapDepartments: "🟠 विभाग",
            departmentsLegend: "🟠 विभाग",
            mapLift: "🟣 लिफ्ट",
            liftLegend: "🟣 लिफ्ट",
            exploreMap: "नक्शा देखें",

            selectFloor: "अपना गंतव्य चुनें और रास्ता देखने के लिए खोजें।",
            routeSteps: "रास्ते के चरण",
            mainCorridor: "मुख्य गलियारा",
            routeFound: "आपका रास्ता तैयार है!",
            distance: "अनुमानित दूरी",
            routeNote: "अस्पताल के नक्शे पर दिखाए गए रास्ते का अनुसरण करें।",
            noRoute: "कृपया पहले अपना गंतव्य चुनें।",
            sameLocation: "आप पहले से ही अपने गंतव्य पर हैं!",
            loading: "आपका रास्ता खोजा जा रहा है...",
            error: "रास्ता नहीं मिल पाया। कृपया फिर कोशिश करें।",
            invalidLocation: "अमान्य स्थान।",
            noRouteAvailable: "कोई रास्ता उपलब्ध नहीं है।",
            units: "प्रदर्शन इकाइयाँ",

            hospitalDirectory: "अस्पताल निर्देशिका",
            directoryTag: "अस्पताल निर्देशिका",
            exploreFloors: "अस्पताल की मंजिलें देखें",
            directoryTitle: "अस्पताल की मंजिलें देखें",
            floorDescription: "हर मंजिल पर उपलब्ध सुविधाओं की जानकारी प्राप्त करें।",
            directoryDescription: "हर मंजिल पर उपलब्ध सुविधाओं की जानकारी प्राप्त करें।",

            groundTitle: "भूतल",
            groundDescription: "रिसेप्शन, आपातकालीन सेवा, फार्मेसी और बिलिंग।",
            groundDesc: "रिसेप्शन, आपातकालीन सेवा, फार्मेसी और बिलिंग।",

            firstTitle: "पहली मंजिल",
            firstDescription: "हृदय रोग, तंत्रिका विज्ञान और ओपीडी।",
            firstDesc: "हृदय रोग, तंत्रिका विज्ञान और ओपीडी।",

            secondTitle: "दूसरी मंजिल",
            secondDescription: "रेडियोलॉजी, एक्स-रे, एमआरआई और पैथोलॉजी।",
            secondDesc: "रेडियोलॉजी, एक्स-रे, एमआरआई और पैथोलॉजी।",

            thirdTitle: "तीसरी मंजिल",
            thirdDescription: "आईसीयू, सामान्य वार्ड, निजी कमरे और ऑपरेशन थिएटर।",
            thirdDesc: "आईसीयू, सामान्य वार्ड, निजी कमरे और ऑपरेशन थिएटर।",

            aboutTitle: "अस्पताल में रास्ता खोजना अब आसान।",
            aboutDescription: "NAVIGO एक स्मार्ट अस्पताल नेविगेशन प्लेटफॉर्म है जो आगंतुकों को विभागों और अस्पताल की सुविधाओं तक आसानी से पहुँचने में मदद करता है।",
            footerTagline: "स्मार्ट नेविगेशन। बेहतर अस्पताल अनुभव।",
            footerCopyright: "डेमो प्रोजेक्ट | आरोग्य मल्टीस्पेशलिटी अस्पताल"
        },

        mr: {
            home: "मुख्यपृष्ठ",
            departments: "विभाग",
            navigation: "मार्गदर्शन",
            about: "आमच्याबद्दल",
            findWay: "तुमचा मार्ग शोधा",

            heroTag: "स्मार्ट हॉस्पिटल नेव्हिगेशन",
            heroHeading: "चांगल्या उपचारांकडे प्रत्येक पाऊल.",
            heroDescription: "आरोग्य मल्टीस्पेशालिटी हॉस्पिटलमध्ये सहज मार्ग शोधा. विभाग आणि सुविधांची माहिती मिळवा.",
            startNavigation: "नेव्हिगेशन सुरू करा →",
            hospitalFloors: "हॉस्पिटलचे मजले",
            facilities: "सुविधा",
            emergencyCare: "आपत्कालीन सेवा",
            yourHospital: "तुमचे हॉस्पिटल",
            systemOnline: "● नेव्हिगेशन सिस्टम सुरू आहे",

            quickTitle: "तुम्हाला कुठे जायचे आहे?",
            quickDescription: "सुरुवात करण्यासाठी तुमचे ठिकाण निवडा.",
            quickDepartments: "विभाग",
            quickDepartmentsDesc: "वैद्यकीय विभाग शोधा",
            quickEmergency: "आपत्कालीन सेवा",
            quickEmergencyDesc: "आपत्कालीन सेवा शोधा",
            quickPharmacy: "औषधालय",
            quickPharmacyDesc: "औषधालय शोधा",
            quickLab: "प्रयोगशाळा",
            quickLabDesc: "तपासणी केंद्र शोधा",

            personalGuide: "तुमचे वैयक्तिक मार्गदर्शक",
            findDestination: "तुमचे ठिकाण शोधा",
            navigationDescription: "तुमचे सध्याचे ठिकाण आणि इच्छित ठिकाण निवडा.",
            startingLocation: "सुरुवातीचे ठिकाण",
            chooseDestination: "इच्छित ठिकाण निवडा",
            mainEntrance: "मुख्य प्रवेशद्वार",
            mainReception: "मुख्य रिसेप्शन",
            selectDepartment: "विभाग निवडा",
            find: "सर्वात लहान मार्ग शोधा →",
            routePlaceholder: "तुमच्या मार्गाची माहिती येथे दिसेल.",

            visualWayfinding: "दृश्य मार्गदर्शन",
            mapHeading: "हॉस्पिटलचा नकाशा पहा",
            mapTitle: "हॉस्पिटल नेव्हिगेशन नकाशा",
            mapDescription: "हॉस्पिटलचे मजले पाहा आणि निवडलेल्या मार्गाचे अनुसरण करा.",
            floorPlan: "हॉस्पिटल नेव्हिगेशन नकाशा",
            currentFloor: "तळमजला",
            ground: "तळमजला",
            floor1: "पहिला मजला",
            floor2: "दुसरा मजला",
            floor3: "तिसरा मजला",

            selectedRoute: "🔵 निवडलेला मार्ग",
            yourLocation: "🟢 तुमचे ठिकाण",
            mapDepartments: "🟠 विभाग",
            departmentsLegend: "🟠 विभाग",
            mapLift: "🟣 लिफ्ट",
            liftLegend: "🟣 लिफ्ट",
            exploreMap: "नकाशा पाहा",

            selectFloor: "तुमचे इच्छित ठिकाण निवडा आणि मार्ग पाहण्यासाठी शोधा.",
            routeSteps: "मार्गाचे टप्पे",
            mainCorridor: "मुख्य मार्गिका",
            routeFound: "तुमचा मार्ग तयार आहे!",
            distance: "अंदाजे अंतर",
            routeNote: "हॉस्पिटलच्या नकाशावर दाखवलेल्या मार्गाचे अनुसरण करा.",
            noRoute: "कृपया प्रथम तुमचे इच्छित ठिकाण निवडा.",
            sameLocation: "तुम्ही आधीच तुमच्या इच्छित ठिकाणी आहात!",
            loading: "तुमचा मार्ग शोधत आहोत...",
            error: "मार्ग सापडला नाही. कृपया पुन्हा प्रयत्न करा.",
            invalidLocation: "अवैध ठिकाण.",
            noRouteAvailable: "मार्ग उपलब्ध नाही.",
            units: "प्रात्यक्षिक एकके",

            hospitalDirectory: "हॉस्पिटल निर्देशिका",
            directoryTag: "हॉस्पिटल निर्देशिका",
            exploreFloors: "हॉस्पिटलचे मजले पाहा",
            directoryTitle: "हॉस्पिटलचे मजले पाहा",
            floorDescription: "प्रत्येक मजल्यावर उपलब्ध असलेल्या सुविधांची माहिती मिळवा.",
            directoryDescription: "प्रत्येक मजल्यावर उपलब्ध असलेल्या सुविधांची माहिती मिळवा.",

            groundTitle: "तळमजला",
            groundDescription: "रिसेप्शन, आपत्कालीन सेवा, औषधालय आणि बिलिंग.",
            groundDesc: "रिसेप्शन, आपत्कालीन सेवा, औषधालय आणि बिलिंग.",

            firstTitle: "पहिला मजला",
            firstDescription: "हृदयरोग, न्यूरोलॉजी आणि ओपीडी.",
            firstDesc: "हृदयरोग, न्यूरोलॉजी आणि ओपीडी.",

            secondTitle: "दुसरा मजला",
            secondDescription: "रेडिओलॉजी, एक्स-रे, एमआरआय आणि पॅथॉलॉजी.",
            secondDesc: "रेडिओलॉजी, एक्स-रे, एमआरआय आणि पॅथॉलॉजी.",

            thirdTitle: "तिसरा मजला",
            thirdDescription: "आयसीयू, जनरल वॉर्ड, खासगी खोल्या आणि ऑपरेशन थिएटर.",
            thirdDesc: "आयसीयू, जनरल वॉर्ड, खासगी खोल्या आणि ऑपरेशन थिएटर.",

            aboutTitle: "हॉस्पिटलमध्ये मार्ग शोधणे आता सोपे.",
            aboutDescription: "NAVIGO हे एक स्मार्ट हॉस्पिटल नेव्हिगेशन प्लॅटफॉर्म आहे जे अभ्यागतांना विभाग आणि हॉस्पिटलमधील सुविधा सहज शोधण्यास मदत करते.",
            footerTagline: "स्मार्ट नेव्हिगेशन. हॉस्पिटलचा उत्तम अनुभव.",
            footerCopyright: "डेमो प्रोजेक्ट | आरोग्य मल्टीस्पेशालिटी हॉस्पिटल"
        }
    };

    // =========================================
    // 3. LOCATION TRANSLATIONS
    // =========================================

    const locationNames = {
        entrance: ["Main Entrance", "मुख्य प्रवेश द्वार", "मुख्य प्रवेशद्वार"],
        reception: ["Reception", "रिसेप्शन", "स्वागत कक्ष"],
        emergency: ["Emergency Ward", "आपातकालीन विभाग", "आपत्कालीन विभाग"],
        pharmacy: ["Pharmacy", "फार्मेसी", "औषधालय"],
        billing: ["Billing Counter", "बिलिंग काउंटर", "बिलिंग काउंटर"],
        lift_g: ["Ground Floor Lift", "भूतल लिफ्ट", "तळमजल्यावरील लिफ्ट"],
        cardiology: ["Cardiology", "हृदय रोग विभाग", "हृदयरोग विभाग"],
        neurology: ["Neurology", "न्यूरोलॉजी विभाग", "मज्जासंस्था विभाग"],
        opd1: ["OPD 1", "ओपीडी १", "ओपीडी १"],
        opd2: ["OPD 2", "ओपीडी २", "ओपीडी २"],
        lift_1: ["First Floor Lift", "पहली मंजिल की लिफ्ट", "पहिल्या मजल्यावरील लिफ्ट"],
        radiology: ["Radiology", "रेडियोलॉजी विभाग", "रेडिओलॉजी विभाग"],
        xray: ["X-Ray Room", "एक्स-रे कक्ष", "एक्स-रे कक्ष"],
        mri: ["MRI Room", "एमआरआई कक्ष", "एमआरआय कक्ष"],
        pathology: ["Pathology Lab", "पैथोलॉजी लैब", "पॅथॉलॉजी प्रयोगशाळा"],
        lift_2: ["Second Floor Lift", "दूसरी मंजिल की लिफ्ट", "दुसऱ्या मजल्यावरील लिफ्ट"],
        icu: ["ICU", "आईसीयू", "अतिदक्षता विभाग"],
        general: ["General Ward", "जनरल वार्ड", "सर्वसाधारण कक्ष"],
        private: ["Private Rooms", "निजी कमरे", "खासगी खोल्या"],
        ot: ["Operation Theatre", "ऑपरेशन थिएटर", "शस्त्रक्रिया कक्ष"],
        lift_3: ["Third Floor Lift", "तीसरी मंजिल की लिफ्ट", "तिसऱ्या मजल्यावरील लिफ्ट"]
    };

    function t(key) {
        return translations[currentLanguage][key] || key;
    }

    function getLocationName(id, fallback = id) {
        const names = locationNames[id];

        if (!names) return fallback;

        const languageIndex = { en: 0, hi: 1, mr: 2 }[currentLanguage];

        return names[languageIndex];
    }

    function getFloorName(floor) {
        const floorNames = {
            G: t("ground"),
            F1: t("floor1"),
            F2: t("floor2"),
            F3: t("floor3")
        };

        return floorNames[floor] || floor;
    }

    // =========================================
    // 4. FLOOR MAP COORDINATES
    // =========================================

    const floorMaps = {
        G: [
            { id: "entrance", x: 45, y: 65 },
            { id: "reception", x: 205, y: 65 },
            { id: "emergency", x: 45, y: 245 },
            { id: "pharmacy", x: 365, y: 65 },
            { id: "billing", x: 365, y: 245 },
            { id: "lift_g", x: 205, y: 245 }
        ],

        F1: [
            { id: "cardiology", x: 45, y: 65 },
            { id: "neurology", x: 365, y: 65 },
            { id: "opd1", x: 45, y: 245 },
            { id: "opd2", x: 365, y: 245 },
            { id: "lift_1", x: 205, y: 155 }
        ],

        F2: [
            { id: "radiology", x: 45, y: 65 },
            { id: "xray", x: 365, y: 65 },
            { id: "mri", x: 45, y: 245 },
            { id: "pathology", x: 365, y: 245 },
            { id: "lift_2", x: 205, y: 155 }
        ],

        F3: [
            { id: "icu", x: 45, y: 65 },
            { id: "general", x: 365, y: 65 },
            { id: "private", x: 45, y: 245 },
            { id: "ot", x: 365, y: 245 },
            { id: "lift_3", x: 205, y: 155 }
        ]
    };

    // =========================================
    // 5. APPLY WEBSITE TRANSLATIONS
    // =========================================

    function applyTranslations() {
        const words = translations[currentLanguage];

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;

            if (words[key] !== undefined) {
                element.textContent = words[key];
            }
        });

        document.documentElement.lang = currentLanguage;

        // Translate starting location options
        if (startSelect) {
            const entranceOption = startSelect.querySelector('option[value="entrance"]');
            const receptionOption = startSelect.querySelector('option[value="reception"]');

            if (entranceOption) entranceOption.textContent = t("mainEntrance");
            if (receptionOption) receptionOption.textContent = t("mainReception");
        }

        // Update duplicated IDs safely
        currentFloorNames.forEach(element => {
            element.textContent = getFloorName(selectedFloor);
        });

        mapTitles.forEach(element => {
            element.textContent = t("floorPlan");
        });

        renderFloor(selectedFloor);
        loadLocations();
        updateRouteDisplay();
    }

    // =========================================
    // 6. RENDER HOSPITAL FLOOR MAP
    // =========================================

    function renderFloor(floor) {
        if (!floorMaps[floor] || !mapCanvas) return;

        selectedFloor = floor;

        floorButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.floor === floor
            );
        });

        currentFloorNames.forEach(element => {
            element.textContent = getFloorName(floor);
        });

        const rooms = floorMaps[floor];

        const floorRoute = currentRoute.filter(
            location => location.floor === floor
        );

        const routePoints = floorRoute
            .map(location => rooms.find(room => room.id === location.id))
            .filter(Boolean);

        const routeLine = routePoints.length > 1
            ? `<polyline
                    points="${routePoints.map(point =>
                        `${point.x + 55},${point.y + 25}`
                    ).join(" ")}"
                    fill="none"
                    stroke="#1677c8"
                    stroke-width="7"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-dasharray="12 5"
                />`
            : "";

        const roomElements = rooms.map(room => {
            const isStart = currentRoute.length > 0 &&
                currentRoute[0].id === room.id;

            const isEnd = currentRoute.length > 0 &&
                currentRoute[currentRoute.length - 1].id === room.id;

            const isLift = room.id.startsWith("lift");

            let fill = isLift ? "#e8f0ff" : "#ffffff";
            let stroke = isLift ? "#7c9bc9" : "#cbd9e6";

            if (isStart) {
                fill = "#e1f7ec";
                stroke = "#15945b";
            }

            if (isEnd) {
                fill = "#fff0e7";
                stroke = "#e87935";
            }

            const label = getLocationName(room.id, room.id);

            return `
                <g>
                    <rect
                        x="${room.x}"
                        y="${room.y}"
                        width="110"
                        height="50"
                        rx="10"
                        fill="${fill}"
                        stroke="${stroke}"
                        stroke-width="2"
                    />

                    <text
                        x="${room.x + 55}"
                        y="${room.y + 29}"
                        text-anchor="middle"
                        font-size="11"
                        font-weight="600"
                        fill="#243b53"
                    >${label}</text>
                </g>
            `;
        }).join("");

        mapCanvas.innerHTML = `
            <svg
                id="hospitalMap"
                viewBox="0 0 520 360"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="${getFloorName(floor)} hospital floor map"
            >
                <defs>
                    <pattern
                        id="grid"
                        width="20"
                        height="20"
                        patternUnits="userSpaceOnUse"
                    >
                        <path
                            d="M20 0 L0 0 0 20"
                            fill="none"
                            stroke="#dce7f0"
                            stroke-width="1"
                        />
                    </pattern>
                </defs>

                <rect width="520" height="360" fill="#f4f8fc"/>
                <rect width="520" height="360" fill="url(#grid)"/>

                <rect
                    x="15"
                    y="135"
                    width="490"
                    height="75"
                    rx="12"
                    fill="#e1eaf3"
                />

                <text
                    x="260"
                    y="175"
                    text-anchor="middle"
                    font-size="12"
                    font-weight="700"
                    fill="#718096"
                >${t("mainCorridor")}</text>

                ${routeLine}
                ${roomElements}
            </svg>
        `;

        mapInstructions.forEach(element => {
            element.textContent = currentRoute.length
                ? `${getFloorName(floor)} — ${t("routeSteps")}`
                : t("selectFloor");
        });

        applyZoom();
    }

    // =========================================
    // 7. MAP ZOOM CONTROLS
    // =========================================

    function applyZoom() {
        const svg = document.getElementById("hospitalMap");

        if (svg) {
            svg.style.transform = `scale(${zoomLevel})`;
            svg.style.transformOrigin = "center center";
        }
    }

    if (zoomIn) {
        zoomIn.addEventListener("click", () => {
            zoomLevel = Math.min(zoomLevel + 0.15, 2);
            applyZoom();
        });
    }

    if (zoomOut) {
        zoomOut.addEventListener("click", () => {
            zoomLevel = Math.max(zoomLevel - 0.15, 0.7);
            applyZoom();
        });
    }

    if (resetZoom) {
        resetZoom.addEventListener("click", () => {
            zoomLevel = 1;
            applyZoom();
        });
    }

    // =========================================
    // 8. LOAD HOSPITAL LOCATIONS
    // =========================================

    async function loadLocations() {
        if (!destinationSelect) return;

        try {
            const response = await fetch("/api/locations");

            if (!response.ok) {
                throw new Error("Unable to load locations");
            }

            allLocations = await response.json();

            const previousValue = destinationSelect.value;

            destinationSelect.innerHTML = "";

            const placeholder = document.createElement("option");
            placeholder.value = "";
            placeholder.textContent = t("selectDepartment");

            destinationSelect.appendChild(placeholder);

            allLocations.forEach(location => {
                if (
                    location.category === "Lift" ||
                    String(location.id).startsWith("lift")
                ) {
                    return;
                }

                const option = document.createElement("option");

                option.value = location.id;
                option.textContent =
                    `${getLocationName(location.id, location.name)} (${getFloorName(location.floor)})`;

                destinationSelect.appendChild(option);
            });

            const previousLocationExists = allLocations.some(location =>
                location.id === previousValue &&
                location.category !== "Lift" &&
                !String(location.id).startsWith("lift")
            );

            if (previousLocationExists) {
                destinationSelect.value = previousValue;
            }

        } catch (error) {
            console.error("Location loading error:", error);

            if (routeResult) {
                routeResult.textContent = t("error");
            }
        }
    }

    // =========================================
    // 9. DISPLAY ROUTE RESULT
    // =========================================

    function updateRouteDisplay() {
        if (!routeResult) return;

        if (!currentRoute.length) {
            routeResult.textContent = t("routePlaceholder");
            return;
        }

        const steps = currentRoute.map((location, index) => `
            <li>
                <strong>${index + 1}.</strong>
                ${getLocationName(location.id, location.name)}
                — ${getFloorName(location.floor)}
            </li>
        `).join("");

        const distanceText = currentDistance !== null
            ? currentDistance
            : "—";

        routeResult.innerHTML = `
            <h3>${t("routeFound")}</h3>

            <p>
                ${t("distance")}:
                ${distanceText} ${t("units")}
            </p>

            <h4>${t("routeSteps")}</h4>

            <ol>${steps}</ol>

            <p>${t("routeNote")}</p>
        `;
    }

    // =========================================
    // 10. FIND SHORTEST ROUTE
    // =========================================

    async function findRoute() {
        if (!startSelect || !destinationSelect || !routeResult) return;

        const start = startSelect.value;
        const destination = destinationSelect.value;

        if (!start || !destination) {
            routeResult.textContent = t("noRoute");
            return;
        }

        if (start === destination) {
            routeResult.textContent = t("sameLocation");
            return;
        }

        if (findButton) {
            findButton.disabled = true;
            findButton.textContent = t("loading");
        }

        routeResult.textContent = t("loading");

        try {
            const response = await fetch(
                `/api/route?start=${encodeURIComponent(start)}&destination=${encodeURIComponent(destination)}`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || t("error"));
            }

            if (!Array.isArray(data.path) || data.path.length === 0) {
                throw new Error(t("noRouteAvailable"));
            }

            currentRoute = data.path;
            currentDistance = data.distance_units ?? null;

            updateRouteDisplay();

            const destinationFloor =
                currentRoute[currentRoute.length - 1].floor;

            renderFloor(destinationFloor);

            const mapSection = document.getElementById("floor-map");

            if (mapSection) {
                mapSection.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

        } catch (error) {
            console.error("Route error:", error);

            currentRoute = [];
            currentDistance = null;

            routeResult.textContent = error.message || t("error");

            renderFloor(selectedFloor);

        } finally {
            if (findButton) {
                findButton.disabled = false;
                findButton.textContent = t("find");
            }
        }
    }

    if (findButton) {
        findButton.addEventListener("click", findRoute);
    }

    // =========================================
    // 11. FLOOR BUTTONS
    // =========================================

    floorButtons.forEach(button => {
        button.addEventListener("click", () => {
            renderFloor(button.dataset.floor);
        });
    });

    // =========================================
    // 12. FLOOR DIRECTORY CARDS
    // =========================================

    floorCards.forEach(card => {
        card.style.cursor = "pointer";

        card.addEventListener("click", () => {
            renderFloor(card.dataset.floor);

            const mapSection = document.getElementById("floor-map");

            if (mapSection) {
                mapSection.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }
        });
    });

    // =========================================
    // 13. LANGUAGE SWITCHING
    // =========================================

    if (languageSelect) {
        languageSelect.addEventListener("change", () => {
            const selectedLanguage = languageSelect.value;

            if (!translations[selectedLanguage]) return;

            currentLanguage = selectedLanguage;

            try {
                localStorage.setItem("navigoLanguage", currentLanguage);
            } catch (error) {
                console.warn("Could not save language preference:", error);
            }

            applyTranslations();
        });
    }

    // =========================================
    // 14. INITIALIZE WEBSITE
    // =========================================

    try {
        const savedLanguage = localStorage.getItem("navigoLanguage");

        if (savedLanguage && translations[savedLanguage]) {
            currentLanguage = savedLanguage;
        }
    } catch (error) {
        console.warn("Could not read saved language:", error);
    }

    if (languageSelect) {
        languageSelect.value = currentLanguage;
    }

    applyTranslations();

});
