import { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Smart.on — ремонт телефонів, ноутбуків, планшетів",
        short_name: "Smart.on",
        description: "Сервісний центр: ремонт телефонів, ноутбуків, планшетів, прошивка, скидання паролів",
        start_url: "/",
        display: "standalone",
        background_color: "#0B0B13",
        theme_color: "#6A0DAD",
        icons: [
            {
                src: "/favicon.ico",
                sizes: "any",
                type: "image/x-icon",
            },
        ],
    }
}

