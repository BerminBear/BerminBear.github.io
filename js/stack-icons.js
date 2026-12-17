const REAPER_SVG = `<svg role="img" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"><title>Reaper</title><path fill-rule="evenodd" clip-rule="evenodd" d="M50.455 102.855c0 25.177 39.647 105.629 77.265 105.629h.001c37.619 0 77.397-76.894 77.397-108.531 0-20.003-18.606-52.373-77.62-52.373-59.013 0-77.043 35.758-77.043 55.275zm50.039 5.634C86.402 93.277 77.656 77.857 77.656 77.857s14.41-7.175 23.824-9.091c.802-.163 1.62-.338 2.458-.516 8.997-1.916 20.189-4.298 36.328 1.496 33.579 12.056 47.896 34.606 47.896 34.606s-21.609-17.401-45.404-20.895c-13.707-2.013-39.203 6.152-39.203 6.152s8.862 9.38 16.075 23.114c1.137 2.165 2.245 4.147 3.306 6.045 5.668 10.137 9.974 17.838 9.974 37.93 0 14.659-11.08 36.443-11.08 36.443s6.223-28.383 1.204-50.825c-3.627-16.223-6.425-18.719-13.02-24.603-2.528-2.255-5.615-5.008-9.52-9.224z"/></svg>`;
const WWISE_SVG = `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Wwise</title><path d="M6 12c0 .7644-.6193 1.3846-1.3846 1.3846-.7645 0-1.3847-.6202-1.3847-1.3846 0-.765.6202-1.3846 1.3847-1.3846C5.3807 10.6154 6 11.2351 6 12m7.8462-5.5384c0 1.0191-.826 1.8461-1.8463 1.8461-1.0188 0-1.8461-.827-1.8461-1.8461 0-1.0197.8273-1.8462 1.8461-1.8462 1.0203 0 1.8463.8265 1.8463 1.8462M1.8462 12a.923.923 0 0 1-.9231.923C.4143 12.923 0 12.5096 0 12c0-.5102.4142-.923.923-.923.51 0 .923.4128.923.923M24 12c0 .5095-.4133.923-.923.923-.5089 0-.9231-.4135-.9231-.923 0-.5102.4142-.923.923-.923.5098 0 .923.4128.923.923m-3.2306 0c0 .7644-.6195 1.3846-1.3847 1.3846C18.6203 13.3846 18 12.7644 18 12c0-.765.6203-1.3846 1.3846-1.3846.7652 0 1.3847.6197 1.3847 1.3846m-8.2252 2.8356c.0034.535.2557 1.0139.6581 1.3139.4006.3332.6584.8409.6584 1.4048 0 1.0139-.8192 1.8303-1.8295 1.8303H12c-1.0116 0-1.8317-.8164-1.8317-1.8303 0-.564.2596-1.0716.6606-1.4048.3999-.3.6615-.7788.6577-1.314v-.1283c-.004-.5395-.2578-1.0183-.6577-1.3154-.401-.336-.6606-.8423-.6606-1.4077 0-1.0125.8201-1.8302 1.8317-1.8302h.0312c1.0103 0 1.8295.8177 1.8295 1.8302 0 .5654-.2578 1.0717-.6584 1.4077a1.6166 1.6166 0 0 0-.658 1.3154v.1284m3.6922-2.7692c.0033.535.2557 1.0139.658 1.3139.4007.3332.6585.8409.6585 1.4048 0 1.0139-.8192 1.8302-1.8295 1.8302h-.031c-1.0118 0-1.8318-.8163-1.8318-1.8302 0-.564.2597-1.0716.6606-1.4048.3999-.3.6614-.7788.6577-1.314v-.1283c-.004-.5395-.2578-1.0183-.6577-1.3154-.401-.336-.6606-.8423-.6606-1.4077 0-1.0125.82-1.8302 1.8318-1.8302h.031c1.0103 0 1.8295.8177 1.8295 1.8302 0 .5654-.2578 1.0717-.6584 1.4077a1.6166 1.6166 0 0 0-.658 1.3154v.1284m-7.3848 0c.0035.535.2559 1.0139.6582 1.3139a1.828 1.828 0 0 1 .6583 1.4048c0 1.0139-.8193 1.8302-1.8294 1.8302h-.0312c-1.0116 0-1.8317-.8163-1.8317-1.8302 0-.564.2596-1.0716.6606-1.4048.3999-.3.6615-.7788.6577-1.314v-.1283c-.004-.5395-.2578-1.0183-.6577-1.3154-.401-.336-.6606-.8423-.6606-1.4077 0-1.0125.8201-1.8302 1.8317-1.8302h.0312c1.0101 0 1.8294.8177 1.8294 1.8302 0 .5654-.2578 1.0717-.6583 1.4077a1.617 1.617 0 0 0-.6582 1.3154v.1284"/></svg>`;
const UNREAL_SVG = `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Unreal Engine</title><path d="M12 0a12 12 0 1012 12A12 12 0 0012 0zm0 23.52A11.52 11.52 0 1123.52 12 11.52 11.52 0 0112 23.52zm7.13-9.791c-.206.997-1.126 3.557-4.06 4.942l-1.179-1.325-1.988 2a7.338 7.338 0 01-5.804-2.978 2.859 2.859 0 00.65.123c.326.006.678-.114.678-.66v-5.394a.89.89 0 00-1.116-.89c-.92.212-1.656 2.509-1.656 2.509a7.304 7.304 0 012.528-5.597 7.408 7.408 0 013.73-1.721c-1.006.573-1.57 1.507-1.57 2.29 0 1.262.76 1.109.984.923v7.28a1.157 1.157 0 00.148.256 1.075 1.075 0 00.88.445c.76 0 1.747-.868 1.747-.868V9.172c0-.6-.452-1.324-.905-1.572 0 0 .838-.149 1.484.346a5.537 5.537 0 01.387-.425c1.508-1.48 2.929-1.902 4.112-2.112 0 0-2.151 1.69-2.151 3.96 0 1.687.043 5.801.043 5.801.799.771 1.986-.342 3.059-1.441Z"/></svg>`;
const UNITY_SVG = `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Unity</title><path d="m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z"/></svg>`;
const CPP_SVG = `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>C++</title><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z"/></svg>`;
const LUA_SVG = `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Lua & JSFX</title><path d="M.38 10.377l-.272-.037c-.048.344-.082.695-.101 1.041l.275.016c.018-.34.051-.682.098-1.02zM4.136 3.289l-.184-.205c-.258.232-.509.48-.746.734l.202.188c.231-.248.476-.49.728-.717zM5.769 2.059l-.146-.235c-.296.186-.586.385-.863.594l.166.219c.27-.203.554-.399.843-.578zM1.824 18.369c.185.297.384.586.593.863l.22-.164c-.205-.271-.399-.555-.58-.844l-.233.145zM1.127 16.402l-.255.104c.129.318.274.635.431.943l.005.01.245-.125-.005-.01c-.153-.301-.295-.611-.421-.922zM.298 9.309l.269.063c.076-.332.168-.664.272-.986l-.261-.087c-.108.332-.202.672-.28 1.01zM.274 12.42l-.275.01c.012.348.04.699.083 1.043l.273-.033c-.042-.336-.069-.68-.081-1.02zM.256 14.506c.073.34.162.682.264 1.014l.263-.08c-.1-.326-.187-.658-.258-.99l-.269.056zM11.573.275L11.563 0c-.348.012-.699.039-1.044.082l.034.273c.338-.041.68-.068 1.02-.08zM23.221 8.566c.1.326.186.66.256.992l.27-.059c-.072-.34-.16-.682-.262-1.014l-.264.081zM17.621 1.389c-.309-.164-.627-.314-.947-.449l-.107.252c.314.133.625.281.926.439l.128-.242zM15.693.572c-.332-.105-.67-.199-1.01-.277l-.063.268c.332.076.664.168.988.273l.085-.264zM6.674 1.545c.298-.15.606-.291.916-.418L7.486.873c-.317.127-.632.272-.937.428l-.015.008.125.244.015-.008zM23.727 11.588l.275-.01a11.797 11.797 0 0 0-.082-1.045l-.273.033c.041.338.068.682.08 1.022zM13.654.105c-.346-.047-.696-.08-1.043-.098l-.014.273c.339.018.683.051 1.019.098l.038-.273zM9.544.527l-.058-.27c-.34.072-.681.16-1.014.264l.081.262c.325-.099.659-.185.991-.256zM1.921 5.469l.231.15c.185-.285.384-.566.592-.834l-.217-.17c-.213.276-.417.563-.606.854zM.943 7.318l.253.107c.132-.313.28-.625.439-.924l-.243-.128c.163.307.314.625.449.945zM18.223 21.943l.145.234c.295-.186.586-.385.863-.594l-.164-.219c-.272.204-.557.4-.844.579zM21.248 19.219l.217.17c.215-.273.418-.561.607-.854l-.23-.148c-.186.285-.385.564-.594.832zM19.855 20.715l.184.203c.258-.23.51-.479.746-.732l-.201-.188c-.23.248-.477.488-.729.717zM22.359 17.504l.244.129c.162-.307.314-.625.449-.945l-.254-.107a11.27 11.27 0 0 1-.439.923zM23.617 13.629l.273.039c.049-.346.082-.695.102-1.043l-.275-.014c-.018.338-.051.682-.1 1.018zM23.156 15.621l.264.086c.107-.332.201-.67.279-1.01l-.268-.063c-.077.333-.169.665-.275.987zM22.453 6.672c.154.303.297.617.424.932l.256-.104c-.131-.322-.277-.643-.436-.953l-.244.125zM8.296 23.418c.331.107.67.201 1.009.279l.062-.268c-.331-.076-.663-.168-.986-.273l-.085.262zM10.335 23.889c.345.049.696.082 1.043.102l.014-.275c-.339-.018-.682-.051-1.019-.098l-.038.271zM17.326 22.449c-.303.154-.613.297-.926.424l.104.256c.318-.131.639-.275.947-.434l.004-.002-.123-.246-.006.002zM4.613 21.467c.274.213.562.418.854.605l.149-.23c-.285-.184-.565-.385-.833-.592l-.17.217zM12.417 23.725l.009.275c.348-.014.699-.041 1.045-.084l-.035-.271c-.336.041-.68.068-1.019.08zM6.37 22.604c.307.162.625.314.946.449l.107-.254c-.313-.133-.624-.279-.924-.439l-.129.244zM3.083 20.041c.233.258.48.51.734.746l.188-.201c-.249-.23-.49-.477-.717-.729l-.205.184zM14.445 23.475l.059.27c.34-.074.68-.162 1.014-.266l-.082-.262c-.325.099-.659.185-.991.258zM21.18.129A2.689 2.689 0 1 0 21.18 5.507 2.689 2.689 0 1 0 21.18.129zM15.324 15.447c0 .471.314.66.852.66.67 0 1.297-.396 1.297-1.016v-.645c-.23.107-.379.141-1.107.24-.735.109-1.042.306-1.042.761zM12 2.818c-5.07 0-9.18 4.109-9.18 9.18 0 5.068 4.11 9.18 9.18 9.18 5.07 0 9.18-4.111 9.18-9.18 0-5.07-4.11-9.18-9.18-9.18zm-2.487 13.77H5.771v-6.023h.769v5.346h2.974v.677zm4.13 0h-.619v-.67c-.405.57-.811.793-1.446.793-.843 0-1.38-.463-1.38-1.182v-3.271h.686v3c0 .52.347.85.893.85.719 0 1.181-.578 1.181-1.461v-2.389h.686v4.33zm-.53-8.393c0-1.484 1.205-2.689 2.689-2.689s2.688 1.205 2.688 2.689-1.203 2.688-2.688 2.688-2.689-1.203-2.689-2.688zm5.567 7.856v.52c-.223.059-.33.074-.471.074-.34 0-.637-.238-.711-.57-.381.406-.918.637-1.471.637-.877 0-1.422-.463-1.422-1.248 0-.527.256-.916.76-1.123.266-.107.414-.141 1.389-.264.545-.066.719-.191.719-.48v-.182c0-.412-.348-.645-.967-.645-.645 0-.957.24-1.016.77h-.693c.041-1 .686-1.404 1.734-1.404 1.066 0 1.627.412 1.627 1.182v2.412c0 .215.133.338.373.338.041-.002.074-.002.149-.017z"/></svg>`;
const GITHUB_SVG = `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>GitHub</title><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`;

export const STACK_WIKI_DATA = {
    "reaper": {
        title: "Reaper",
        subtitle: "Primary Workstation",
        summary: "Reaper is my DAW of choice for all audio work. Creating scripts and workflows in Reaper speeds up alot of repetitive tasks, naming, editing, and daily exports.",
        sections: [
            {
                heading: "Reaper Scripts & Workflows",
                mediaSide: "left",
                image: "images/wiki/reaper-scripts.jpg",
                video: "",
                body: "A collection of scripts and workflows built for Reaper to speed up repetitive tasks, naming, editing, and daily exports.",
                githubButton: {
                    name: "View on GitHub",
                    url: "https://github.com/berminbear",
                    bg: "#181717",
                    hoverBg: "#2b2a29"
                }
            }
        ]
    },
    "wwise": {
        title: "Wwise",
        subtitle: "Certified · Music, Sound Design & Test Game",
        summary: "Certified in Wwise with dedicated demonstration projects for both music and sound design, alongside a test game for hands-on implementation.",
        sections: [
            {
                heading: "Wwise Certification & Test Game",
                mediaSide: "right",
                image: "images/wiki/wwise-testgame.jpg",
                video: "",
                body: "Certified in Wwise and using a dedicated test game to test and verify interactive audio systems, triggers, and mix behavior in real time."
            },
            {
                heading: "Demo Project: Music",
                mediaSide: "left",
                image: "images/wiki/wwise-music.jpg",
                video: "",
                body: "A Wwise demonstration project where music layers, transitions, and states are driven dynamically."
            },
            {
                heading: "Demo Project: Sound Design",
                mediaSide: "right",
                image: "images/wiki/wwise-sfx.jpg",
                video: "",
                body: "A Wwise demonstration project focused on variation, layering, and interactive sound design."
            }
        ]
    },
    "unreal": {
        title: "Unreal Engine",
        subtitle: "Baldur's Gate 1 Recreation & Skeletons",
        summary: "Projects and systems built in Unreal, often centered around more immersive and reactive auditory systems.",
        sections: [
            {
                heading: "Baldur's Gate 1 Recreation",
                mediaSide: "left",
                image: "images/wiki/bg1-unreal.jpg",
                video: "",
                body: "Work on the Baldur's Gate 1 recreation in Unreal, combining classic CRPG atmosphere with modern engine and system structure."
            },
            {
                heading: "What Do You Call a Group of Skeletons",
                mediaSide: "right",
                image: "images/cards/skeletons-card.jpg",
                video: "",
                body: "Audio, music, and implementation for the Skeletons project built in Unreal."
            }
        ]
    },
    "unity": {
        title: "Unity",
        subtitle: "CrocoDine, Hobby Projects, Scripts & Tools",
        summary: "Unity is my engine of choice for hobby projects and rapid prototypes.",
        sections: [
            {
                heading: "CrocoDine & Hobby Projects",
                mediaSide: "left",
                image: "images/cards/crocodine-card.png",
                video: "",
                body: "CrocoDine along with smaller hobby projects experimenting with gameplay mechanics, audio setups, and rapid prototypes in Unity."
            },
            {
                heading: "Scripts & Tools in Unity",
                mediaSide: "right",
                image: "images/wiki/unity-tools.jpg",
                video: "",
                body: "Scripts and utilities built in Unity to simplify data handling, testing, and workflows."
            }
        ]
    },
    "cpp": {
        title: "C++ · Java · C · SQL",
        subtitle: "Education, Languages & BG1 SQL/Unreal Systems",
        summary: "I have a bachelor's degree in Computer Science towards Video Game Development and have worked with C++, Java, C, and SQL through coursework and projects. I use it for plugin creation and WAAPI scripting in Wwise, as well as for DSP systems and data handling in Unreal.",
        sections: [
            {
                heading: "Education: C++, Java, C & SQL",
                mediaSide: "left",
                image: "images/wiki/cpp-education.jpg",
                video: "",
                body: "Worked with C++, Java, C, and SQL through coursework, focusing on structure, data modeling, and how systems interact."
            },
            {
                heading: "Unreal + SQL in the BG1 Project",
                mediaSide: "right",
                image: "images/wiki/bg1-sql-unreal.jpg",
                video: "",
                body: "How data and structure are managed with SQL and connected with Unreal in the Baldur's Gate 1 project."
            }
        ]
    },
    "lua": {
        title: "Lua",
        subtitle: "Reaper Scripts, BG1/BG2 Mods & Battle Tracks",
        summary: "Lua was the first programming language I learned as I wanted to learn how to make mods for Baldur's Gate. Nowadays I use it mainly for Reaper scripts.",
        sections: [
            {
                heading: "Reaper Scripts I Enjoy Building",
                mediaSide: "left",
                image: "images/wiki/reaper-lua.jpg",
                video: "",
                body: "Scripts created for Reaper to automate and streamline tasks during audio work."
            },
            {
                heading: "BG1 Mods: New Characters & Spells",
                mediaSide: "right",
                image: "images/wiki/bg1-mods.jpg",
                video: "",
                body: "Mods for Baldur's Gate 1 adding custom characters and spells."
            },
            {
                heading: "Looping Battle Tracks in BG1 & BG2",
                mediaSide: "left",
                image: "images/wiki/bg1-bg2-battle.jpg",
                video: "",
                body: "Looping combat music implemented for both Baldur's Gate 1 and Baldur's Gate 2."
            }
        ]
    },
    "github": {
        title: "GitHub",
        subtitle: "Version Control, Code & Project Archive",
        summary: "Version control with Git and GitHub for code, databases, tools, and game projects.",
        sections: [
            {
                heading: "Code, Prototypes & Version History",
                mediaSide: "right",
                image: "",
                video: "",
                body: "Using GitHub to version code, systems, and prototypes, keep track of changes, and easily revert or follow development over time."
            }
        ]
    }
};

export const STACK_ICONS = [
    { id: "reaper", name: "Reaper", svg: REAPER_SVG },
    { id: "wwise", name: "Wwise", svg: WWISE_SVG },
    { id: "unreal", name: "Unreal Engine", svg: UNREAL_SVG },
    { id: "unity", name: "Unity", svg: UNITY_SVG },
    { id: "cpp", name: "C++ · Java · C · SQL", svg: CPP_SVG },
    { id: "lua", name: "Lua", svg: LUA_SVG },
    { id: "github", name: "GitHub", svg: GITHUB_SVG }
];

function renderGithubButton(btn) {
    if (!btn) return "";
    const bg = btn.bg || "#181717";
    const hoverBg = btn.hoverBg || "#2b2a29";
    return `
        <div class="pt-2">
            <a href="${btn.url}" target="_blank" rel="noopener noreferrer"
               class="no-gold-hover inline-flex items-center justify-center gap-2.5 font-mono font-bold text-xs uppercase tracking-widest px-4 py-2.5 rounded-md transition-colors shadow-lg border border-white/15"
               style="background-color: ${bg}; color: #ffffff;"
               onmouseover="this.style.backgroundColor='${hoverBg}'"
               onmouseout="this.style.backgroundColor='${bg}'">
                <span class="w-4 h-4 inline-flex items-center justify-center shrink-0 [&>svg]:w-full [&>svg]:h-full [&>svg]:fill-current">
                    ${GITHUB_SVG}
                </span>
                ${btn.name || "View on GitHub"}
            </a>
        </div>
    `;
}

function renderWikiMedia(section) {
    if (section.video) {
        return `
            <div class="wiki-media-box">
                <video src="${section.video}" ${section.image ? `poster="${section.image}"` : ""} controls playsinline preload="metadata"></video>
            </div>
        `;
    }
    if (section.image) {
        return `
            <div class="wiki-media-box">
                <img src="${section.image}" alt="${section.heading}" loading="lazy">
            </div>
        `;
    }
    return "";
}

function renderWikiSection(section) {
    const hasMedia = Boolean(section.video || section.image);
    const isLeft = section.mediaSide === "left";
    const githubBtnHtml = renderGithubButton(section.githubButton);

    if (!hasMedia) {
        return `
            <article class="wiki-section-card space-y-2">
                <h4 class="text-base font-bold text-white" style="font-family: 'Plus Jakarta Sans', sans-serif;">${section.heading}</h4>
                <p class="text-sm text-slate-300 leading-relaxed" style="font-family: 'Plus Jakarta Sans', sans-serif;">${section.body}</p>
                ${githubBtnHtml}
            </article>
        `;
    }

    const textCol = `
        <div class="md:col-span-7 space-y-2 ${isLeft ? "md:order-2" : "md:order-1"}">
            <h4 class="text-base font-bold text-white" style="font-family: 'Plus Jakarta Sans', sans-serif;">${section.heading}</h4>
            <p class="text-sm text-slate-300 leading-relaxed" style="font-family: 'Plus Jakarta Sans', sans-serif;">${section.body}</p>
            ${githubBtnHtml}
        </div>
    `;

    const mediaCol = `
        <div class="md:col-span-5 ${isLeft ? "md:order-1" : "md:order-2"}">
            ${renderWikiMedia(section)}
        </div>
    `;

    return `
        <article class="wiki-section-card grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            ${isLeft ? `${mediaCol}${textCol}` : `${textCol}${mediaCol}`}
        </article>
    `;
}

export function openStackWikiModal(id) {
    const entry = STACK_WIKI_DATA[id];
    const modal = document.getElementById("stack-wiki-modal");
    const body = document.getElementById("stack-wiki-modal-body");
    const wrapper = document.getElementById("stack-wiki-modal-wrapper");
    if (!entry || !modal || !body || !wrapper) return;

    const sectionsHtml = (entry.sections || []).map(renderWikiSection).join("");

    body.innerHTML = `
        <div class="space-y-6 pr-1">
            <div class="border-b border-white/10 pb-4">
                <h2 class="text-2xl sm:text-3xl font-extrabold text-white mt-1">${entry.title}</h2>
                ${entry.summary ? `<p class="text-sm text-slate-300 mt-2 leading-relaxed" style="font-family: 'Plus Jakarta Sans', sans-serif;">${entry.summary}</p>` : ""}
            </div>
            <div class="space-y-4">
                ${sectionsHtml}
            </div>
        </div>
    `;

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    setTimeout(() => {
        modal.classList.add("opacity-100");
        wrapper.classList.remove("scale-95");
        wrapper.classList.add("scale-100");
    }, 30);
}

export function closeStackWikiModal() {
    const modal = document.getElementById("stack-wiki-modal");
    const wrapper = document.getElementById("stack-wiki-modal-wrapper");
    if (!modal || !wrapper) return;

    modal.querySelectorAll("video").forEach((v) => v.pause());

    modal.classList.remove("opacity-100");
    wrapper.classList.remove("scale-100");
    wrapper.classList.add("scale-95");
    document.body.style.overflow = "";

    setTimeout(() => {
        modal.classList.add("hidden");
    }, 250);
}

export function initStackIcons(selector = "#tech-stack-icons") {
    const host = document.querySelector(selector);
    if (!host) return;

    host.classList.add("stack-icon-strip");
    host.setAttribute("aria-label", "DAWs, audio middleware, game engines, programming languages, and version control");

    host.innerHTML = STACK_ICONS.map(({ id, name, svg }) => `
        <button type="button" class="stack-icon-item" data-stack-id="${id}" title="${name}" aria-label="${name}">
            ${svg}
        </button>
    `).join("");

    host.querySelectorAll("[data-stack-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
            openStackWikiModal(btn.dataset.stackId);
        });
    });

    const modal = document.getElementById("stack-wiki-modal");
    if (modal && !modal.dataset.bound) {
        modal.dataset.bound = "true";
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeStackWikiModal();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !modal.classList.contains("hidden")) {
                closeStackWikiModal();
            }
        });
    }

    window.openStackWikiModal = openStackWikiModal;
    window.closeStackWikiModal = closeStackWikiModal;
}