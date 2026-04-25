function show(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function encrypt() {
    let text = document.getElementById("encInput").value;
    document.getElementById("encOutput").innerText = java.encrypt(text);
}

function decrypt() {
    let text = document.getElementById("decInput").value;
    document.getElementById("decOutput").innerText = java.decrypt(text);
}

let links = {
    m7md_ali: {
        linkedin: "https://www.linkedin.com/in/mohamed-ali-b08a9a404",
        github: "https://github.com/mo7amed-925"
    },
    amr: {
        linkedin: "https://linkedin.com",
        github: "https://github.com"
    },
    ammar: {
        linkedin: "https://linkedin.com",
        github: "https://github.com"
    },
    youssef: {
        linkedin: "https://www.linkedin.com/in/youssef-tarek-049558380",
        github: "https://github.com"
    },
    m7md_wael: {
        linkedin: "https://www.linkedin.com/in/mohamed-wael-abdel-latif-348521396/",
        github: "https://github.com"
    }
};

function openModal(name) {
    document.getElementById("modal").classList.remove("hidden");

    document.getElementById("linkedinBtn").onclick = () =>
        java.openLink(links[name].linkedin);

    document.getElementById("githubBtn").onclick = () =>
        java.openLink(links[name].github);
}

function closeModal() {
    document.getElementById("modal").classList.add("hidden");
}