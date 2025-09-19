const courses = [
    {
        id: 1,
        icons: "imgs/desktop-computer.png",
        title: "Kompyuter  Savodxonligi",
        description: "Kursda siz kompyuter bilan tuliq ishlash kunikmasiga va undan tashqari ZOOM, Word, Excel, Point va Access dasturlarida ishlash o'rgatiladi.",
        descImg: "imgs/descImg.webp",

    },
    {
        id: 2,
        icons: "imgs/3d.png",
        title: "3D Modelling",
        description: "3D modeling is considered one of the most profitable areas, the average salary starts from $500. This area is now a modern profession!!!",
        descImg: "imgs/descImg.webp",

    },
    {
        id: 3,
        icons: "imgs/dizayn.svg",
        title: "Social Media Marketing",
        description: " Social Media Marketing Social Media Marketing (SMM) is a strategic way of using social media sites and social networks to sell a company's products and services. Social media marketing involves reaching new customers, building a company's reputation, and working with existing customers to promote the culture, purpose, or direction they want.",
        descImg: "imgs/descImg.webp",

    },
    {
        id: 4,
        icons: "https://iqtidor.uicgroup.tech/media/courses/icons/2024/04/17/IT_ingliz.svg",
        title: "English for IT",
        description: "Currently, in Uzbekistan many programmers struggling from lack of language to work for freelancing to worldwide companies, that’s why we are happy to offer to grow your English to the next level! Advance your English with 'IQ'!",
        descImg: "imgs/descImg.webp",

    },
    {
        id: 5,
        icons: "imgs/adjs.png",
        title: "JavaScript",
        description: "Front-end Web development provides access to the part of a page that is viewed by users of a website or mobile applications. In advanced courses, you will learn to professionally work with JavaScript or React Js.",
        descImg: "imgs/descImg.webp",

    },
    {
        id: 6,
        icons: "https://iqtidor.uicgroup.tech/media/courses/icons/2024/04/17/SMM_kurs.svg",
        title: "SMM kursi",
        description: "Social Media Marketing (SMM) - kompaniyaning mahsulot va xizmatlarini sotish uchun ijtimoiy media saytlari va ijtimoiy tarmoqlardan foydalanishning strategik yo‘li hisoblanadi. Ijtimoiy media marketing tarmoqlari orqali yangi mijozlarga erishish, kompaniyaning obro‘sini oshirish hamda  mavjud mijozlar bilan ishlash, va ular istagan madaniyat, maqsad yoki yo‘nalishni targ‘ib qilish bilan shug‘ullanadi.",
        descImg: "imgs/descImg.webp",

    },
    {
        id: 7,
        icons: "imgs/dizayn.svg",
        title: "Robototexnika",
        description: "«Robotexnika» kursi 8 yoshdan 16 yoshgacha bo'lgan bolalar uchun mo'ljallangan. Kurs doirasida siz robototexnika asoslarini o'rganishingiz mumkin: (robotlar tushunchasi, atamalari va tamoyillari);",
        descImg: "imgs/descImg.webp",
        courseBox: [
            {
                id: 1,
                icons: "",
                title: "Software Engineering"
            }
        ]
    },
    {
        id: 8,
        icons: "https://iqtidor.uicgroup.tech/media/courses/icons/2024/05/01/phone_1_1.png",
        title: "Mobile Developer",
        description: "Mobile developer mobil qurilmalar uchun dasturiy mahsulotlarni ishlab chiqishga ixtisoslashgan.Mobil ilovalar mavzuga va bajarilgan vazifalarga qarab turli xil boʻladi. Oʻyin-kulgi dasturlari `(tillarni oʻrganish, kitoblarni oʻqish, sayohat qilish, sport), xarid qilish ilovalari (e-tijorat segmenti)` va alohida toifadagi mobil oʻyinlar mavjud.",
        descImg: "imgs/descImg.webp",

    },
    {
        id: 9,
        icons: "https://iqtidor.uicgroup.tech/media/courses/icons/2024/10/24/foundation.png",
        title: "Foundation (Phyton)",
        description: "Python tili mavjud bo'lgan dasturlash tillari ichida eng ko'p ishlatiladigan tillardan biri hisoblanib, u sintaksisini soddaligi va murakkab emasligi bilan ajralib turadi. Bu esa tilni o'rganishni osonlashtiradi va foydalanuvchilar soni ham ko'pligini taminlaydi.",
        descImg: "imgs/descImg.webp",

    },
    {
        id: 10,
        icons: "imgs/ps.png",
        title: "Backend",
        description: "Back-end kursi o'z ichiga veb-server yaratish, API lar bilan ishlash, ma'lumotlar ombori bilan ishlashni o'rgatishni o'z ichiga oladi",
        descImg: "imgs/descImg.webp",

    }
]


const boxCard = document.querySelector(".box-card");
const mainBox = document.querySelector("main");



courses.map((item, id) => {
    const card = document.createElement("div");
    const cardImgBox = document.createElement("div");
    const cardImg = document.createElement("img");
    const title = document.createElement("p");
    card.setAttribute("class", "card"),
        card.append(cardImgBox),

        cardImgBox.setAttribute("class", "card-img"),
        cardImgBox.append(cardImg),
        cardImg.src = item.icons,

        title.textContent = item.title,

        card.append(title)
    boxCard.append(card)



    //clicked

    card.addEventListener("click", (e) => {
        const boxx = document.querySelector(".boxx");
        const main = document.querySelector("main");

        const courses = document.querySelector(".courses")
        courses.classList.add("active")
        main.classList.add("active");
        boxx.innerHTML = `
        <div class ="container">
            <button class="close">Ortga qaytish</button>
            <div class="slug-box">
                <img src=${item.descImg} alt=${item.description}>
                <div>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <button>Coursga yozilish</button>
                </div>
            </div>
        </div>
        `
        boxx.classList.remove("active");

        
        const closed = document.querySelector(".close");

        closed.addEventListener("click", () => {
            main.classList.remove("active")
            boxx.classList.add("active");
            courses.classList.remove("active")
        })
    })
})

