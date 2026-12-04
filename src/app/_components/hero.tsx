'use client'

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

import slide1 from "../../../public/1.jpg";
import slide2 from "../../../public/2.jpg";
import slide3 from "../../../public/3.jpg";

export function Hero() {
    const settings = {
        dots: true,
        speed: 600,
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 4500,
        pauseOnHover: true,
    };

    return (
        <section className="mb-10 md:mb-20">
            <Slider {...settings}>
                {[slide1, slide2, slide3].map((slide, index) => (
                    <div key={index}>
                        <div className="relative">
                            <Image
                                src={slide}
                                alt={`Projeto de serralheria e portão metálico ${index + 1}`}
                                width={1920}
                                height={1080}
                                priority={index === 0}
                                className="h-[420px] w-full object-cover md:h-[620px]"
                                sizes="100vw"
                            />
                            <div className="absolute inset-0 flex items-end justify-center bg-black/25 pb-12 md:pb-16">
                                <a
                                    href="#contato"
                                    className="inline-flex items-center justify-center rounded-md border border-white bg-red-700 px-7 py-3.5 text-center font-semibold text-white shadow-lg transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                    Solicite um Orçamento
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
        </section>
    );
}
