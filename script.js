let startIndex = 0;

const cards = [
  document.getElementById("card1"),
  document.getElementById("card2"),
  document.getElementById("card3")
];
const dot1 = document.querySelectorAll(".achDot");

const data = {
  thomso: ["photos/image5.png", "photos/image2.png", "photos/image3.png"],
  iitrms: ["photos/image2.png", "photos/image3.png", "photos/image5.png"],
  cognizance: ["photos/image3.png", "photos/image5.png", "photos/image2.png"],
  convocation: ["photos/image5.png", "photos/image3.png", "photos/image2.png"],
  tedx: ["photos/image2.png", "photos/image5.png", "photos/image3.png"],
  eunoia: ["photos/image3.png", "photos/image2.png", "photos/image5.png"],
  interiit: ["photos/image5.png", "photos/image2.png", "photos/image3.png"]
};

const patentData = [
  {
    img: "photos/image6.png",
    title: "IITR’s Architecture Department ranked 1st among all colleges in India",
    text: "Department of Architecture, IIT Roorkee remains unparalleled and has maintained its position as rank #1 in the National Institutional Ranking Framework (NIRF) Rankings for 2023. This is the third consecutive time IIT Roorkee has been ranked #1 in NIRF India ranking."
  },
  {
    img: "photos/image2.png",
    title: "IIT Roorkee achieves excellence in research",
    text: "IIT Roorkee continues to lead in innovation and research across multiple domains..."
  },
  {
    img: "photos/image3.png",
    title: "Global recognition for IITR",
    text: "The institute has been recognized globally for its academic and research excellence..."
  }
];

const fogData = [
  {
    title: "REAL-TIME FOG REMOVAL SYSTEM AND ITS METHOD THEREOF",
    text: " The present invention provides a visible and near-infrared band deep learning and pixel sharing-based system and method for image an video dehazing. It successfully restores hazy/foggy images with a wide range of haze/fog conditions. Unlike the prior art; the proposed invention utilized a wide electromagnetic spectrum for imaging from 400nm to 1400nm wavelength and performed dehazing/ defogging in the entire range (visible and NIR bands). For this task, a data-driven approach is developed to learn appropriate features from the input imagemsequences. The spatial multiscale features are extracted using completely separable ID layers that allow pipeline stage insertion to enhance... "
  },
  {
    title: "AI BASED TRAFFIC MANAGEMENT SYSTEM",
    text: "This system uses AI models to monitor and optimize traffic flow in real time, reducing congestion and improving safety..."
  },
  {
    title: "SMART WATER MONITORING SYSTEM",
    text: "An IoT-based system that tracks water quality and usage in real-time for efficient resource management..."
  }
];

let fogIndex = 0;

const fogTitle = document.getElementById("fog-title");
const fogText = document.getElementById("fog-text");

function updateFog(index){
  fogTitle.innerText = fogData[index].title;
  fogText.innerText = fogData[index].text;
}

document.getElementById("arw2").onclick = () => {
  fogIndex = (fogIndex + 1) % fogData.length;
  updateFog(fogIndex);
};

document.getElementById("arw1").onclick = () => {
  fogIndex = (fogIndex - 1 + fogData.length) % fogData.length;
  updateFog(fogIndex);
};
updateFog(0);


let patentIndex = 0;

const eventItems = document.querySelectorAll(".events li");

const eventKeys = [
  "thomso",
  "iitrms",
  "cognizance",
  "convocation",
  "tedx",
  "eunoia",
  "interiit"
];

const pImg = document.getElementById("patent-img");
const pTitle = document.getElementById("patent-title");
const pText = document.getElementById("patent-text");

function updatePatent(i){
  patentIndex = i;

  pImg.src = patentData[i].img;
  pTitle.innerText = patentData[i].title;
  pText.innerText = patentData[i].text;
}

document.querySelector(".nextPatent").addEventListener("click", () => {
  patentIndex = (patentIndex + 1) % patentData.length;
  updatePatent(patentIndex);
});

document.querySelector(".prevPatent").addEventListener("click", () => {
  patentIndex = (patentIndex - 1 + patentData.length) % patentData.length;
  updatePatent(patentIndex);
});



let currentEvent = "thomso";
let index = 0;

const img = document.getElementById("slider-img");
const dots = document.querySelectorAll(".dot");

function showImage(i) {
  index = i;
  img.src = data[currentEvent][index];

  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

document.querySelector(".next").onclick = () => {
  index = (index + 1) % data[currentEvent].length;
  showImage(index);
};

document.querySelector(".prev").onclick = () => {
  index = (index - 1 + data[currentEvent].length) % data[currentEvent].length;
  showImage(index);
};

eventItems.forEach((item, i) => {
  item.addEventListener("click", () => {
    
    eventItems.forEach(li => li.classList.remove("active"));
    item.classList.add("active");

    currentEvent = eventKeys[i];
    index = 0;
    showImage(index);
  });
});

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    showImage(i);
  });
});

const achData = [
  {
    img: "photos/image2.png",
    title: "IIT Roorkee's Perovskite Start-Up Wins in IOCL Challenge for Solar Innovation",
    text: "IIT Roorkee's Perovskite Innovation Pvt Ltd wins Indian Oil's Start-Up Challenge award, aiming to drive green energy initiatives for a sustainable future. Know details here Perovskite Innovation Pvt Ltd, an Indian"
  },
  {
    img: "photos/image3.png",
    title: "IIT Roorkee-based startup develops gun-shot detection technology",
    text: "A startup, Linearised Amplifier Technologies and Services (Linear-AmpTech), incubated at iHub DivyaSampark of Indian Institute of Technology (IIT) Roorkee has secured the top spot in the Dare to Dream 4.0 contest"
  },
  {
    img: "photos/image4.png",
    title: "IIT Roorkee leads study on Advanced Grid-Scale Energy Storage Technologies",
    text: "This comprehensive study positions IIT Roorkee at the forefront of cutting-edge research, showcasing its dedication to providing India-centric solutions for a sustainable and resilient energy future"
  },
  {
    img: "photos/image5.png",
    title: "New Innovation 1",
    text: "This comprehensive study positions IIT Roorkee at the forefront of cutting-edge research, showcasing its dedication to providing India-centric solutions for a sustainable and resilient energy future."
  },
  {
    img: "photos/image6.png",
    title: "New Innovation 2",
    text: "A startup, Linearised Amplifier Technologies and Services (Linear-AmpTech), incubated at iHub DivyaSampark of Indian Institute of Technology (IIT) Roorkee has secured the top spot in the Dare to Dream 4.0 contest"
  },
  {
    img: "photos/device.png",
    title: "New Innovation 3",
    text: "IIT Roorkee's Perovskite Innovation Pvt Ltd wins Indian Oil's Start-Up Challenge award, aiming to drive green energy initiatives for a sustainable future. Know details here Perovskite Innovation Pvt Ltd, an Indian"
  }
];

function updateDots() {
  let activeIndex = Math.floor(startIndex / 3);

  dot1.forEach(d => d.classList.remove("active"));

  if (dot1[activeIndex]) {
    dot1[activeIndex].classList.add("active");
  }
}

function updateCards() {
  for (let i = 0; i < 3; i++) {
    let dataIndex = (startIndex + i) % achData.length;

    let img = cards[i].querySelector("img");
    let title = cards[i].querySelector("h3");
    let text = cards[i].querySelector("p");

    img.src = achData[dataIndex].img;
    title.innerText = achData[dataIndex].title;
    text.innerText = achData[dataIndex].text;
  }
  updateDots();
}
dot1.forEach((d, index) => {
  d.addEventListener("click", () => {
    startIndex = index * 3;
    updateCards();
  });
});
document.getElementById("ach-next").onclick = () => {
  startIndex = (startIndex + 1) % achData.length;
  updateCards();
};

document.getElementById("ach-prev").onclick = () => {
  startIndex = (startIndex - 1 + achData.length) % achData.length;
  updateCards();
};
updatePatent(0);
updateCards();