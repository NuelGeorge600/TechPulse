const episodes = [
    {
        id: "1",
        title: "How AI Is Changing Our World",
        topic: "Artificial Intelligence",
        image: "assets/images/episodes/ai.jpg",
        description: "This episode explores how artificial intelligence is changing everyday life. We look at how AI is being used in education, healthcare, business and communication, including the opportunities and challenges it creates."
    },
    {
        id: "2",
        title: "The Rise of African Tech Startups",
        topic: "African Technology",
        image: "assets/images/episodes/african-startups.jpg",
        description: "This episode explores the growth of technology startups across Africa. We discuss how young entrepreneurs are using innovation to solve local problems, create opportunities and contribute to economic development."
    },
    {
        id: "3",
        title: "Staying Safe in the Digital World",
        topic: "Cybersecurity",
        image: "assets/images/episodes/cybersecurity.jpg",
        description: "This episode discusses common cybersecurity threats such as phishing, online scams and data theft. It also explains simple ways people can protect their online accounts and personal information."
    },
    {
        id: "4",
        title: "Digital Skills for the Future",
        topic: "Digital Education",
        image: "assets/images/episodes/digital-skills.jpg",
        description: "This episode examines the importance of digital skills in today's world. We explore computer literacy, communication, problem-solving and digital creativity as skills that can prepare people for future opportunities."
    },
    {
        id: "5",
        title: "Building a Business in the Digital Age",
        topic: "Entrepreneurship",
        image: "assets/images/episodes/digital-business.jpg",
        description: "This episode explores how businesses can use digital tools to promote products, reach customers and improve their operations. We also consider the opportunities and challenges of doing business in a digital economy."
    },
    {
        id: "6",
        title: "The Future of Healthcare Technology",
        topic: "Health Technology",
        image: "assets/images/episodes/healthcare-tech.jpg",
        description: "This episode explores how technology is changing healthcare delivery. We discuss telemedicine, digital health records and other innovations that can improve access to healthcare and support health professionals."
    }
];

const params = new URLSearchParams(window.location.search);
const episodeId = params.get("id");

const selectedEpisode = episodes.find(function (episode) {
    return episode.id === episodeId;
});

const detailTitle = document.getElementById("detailTitle");
const detailDescription = document.getElementById("detailDescription");
const detailSource = document.getElementById("detailSource");
const episodePlayer = document.getElementById("episodePlayer");

if (selectedEpisode) {
    detailTitle.textContent = selectedEpisode.title;
    detailDescription.textContent = selectedEpisode.description;
    detailSource.textContent = "Topic: " + selectedEpisode.topic;

    const episodeImage = document.createElement("img");
    episodeImage.src = selectedEpisode.image;
    episodeImage.alt = selectedEpisode.title;
    episodeImage.style.width = "100%";
    episodeImage.style.maxHeight = "380px";
    episodeImage.style.objectFit = "cover";

    episodePlayer.innerHTML = "";
    episodePlayer.appendChild(episodeImage);

} else {
    detailTitle.textContent = "Episode Not Found";
    detailDescription.textContent = "Sorry, the episode you are looking for does not exist.";
    detailSource.textContent = "";
    episodePlayer.innerHTML = "";
}
