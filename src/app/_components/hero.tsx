
'use client'

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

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

    const slides = ["/1.png", "/2.png", "/3.png"];

    return (
        <section id="inicio" className="mb-10 md:mb-20">
            <Slider {...settings}>
                {slides.map((slide, index) => (
                    <div key={slide}>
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
                            <div className="absolute inset-0 bg-black/25" aria-hidden="true" />
                        </div>
                    </div>
                ))}
            </Slider>
        </section>
    );
}
