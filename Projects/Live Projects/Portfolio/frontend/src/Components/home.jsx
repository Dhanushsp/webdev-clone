import React, { useEffect, useRef } from "react";
import card1 from "../assets/img1.jpg";
import card2 from "../assets/img2.jpg";
import card3 from "../assets/img3.jpg";
import card4 from "../assets/img4.jpg";

const Carousel = () => {
  const carouselRef = useRef(null);
  const sliderRef = useRef(null);
  const thumbnailRef = useRef(null);
  const nextButtonRef = useRef(null);
  const prevButtonRef = useRef(null);

  const timeRunning = 1000; // Animation duration
  const timeAutoNext = 5000; // Auto-slide interval
  let runNextAuto;

  const moveSlider = (direction) => {
    const sliderItems = sliderRef.current.querySelectorAll(".slide");
    const thumbnails = thumbnailRef.current.querySelectorAll(".thumbnail");

    if (direction === "next") {
      sliderRef.current.appendChild(sliderItems[0]);
      thumbnailRef.current.appendChild(thumbnails[0]);
    } else {
      sliderRef.current.prepend(sliderItems[sliderItems.length - 1]);
      thumbnailRef.current.prepend(thumbnails[thumbnails.length - 1]);
    }

    resetAutoSlide();
  };

  const resetAutoSlide = () => {
    clearTimeout(runNextAuto);
    runNextAuto = setTimeout(() => moveSlider("next"), timeAutoNext);
  };

  useEffect(() => {
    resetAutoSlide();

    return () => clearTimeout(runNextAuto);
  }, []);

  const images = [card1, card2, card3, card4];

  return (
    <div ref={carouselRef} className="carousel relative overflow-hidden w-screen h-screen bg-gray-900 text-white">
      {/* Main Slider */}
      <div ref={sliderRef} className="slider flex transition-transform duration-500 ease-in-out">
        {images.map((img, index) => (
          <div key={index} className="slide relative w-full flex-shrink-0">
            <img src={img} alt={`Slide ${index + 1}`} className="w-full h-screen object-cover" />
            <div className="absolute bottom-10 left-10 bg-black bg-opacity-50 p-4 rounded-lg">
              <h1 className="text-3xl font-bold">Slide {index + 1}</h1>
              <p className="text-gray-300">This is the description for slide {index + 1}.</p>
            </div>
          </div>
        ))}
      </div>

      {/* Thumbnails */}
      <div ref={thumbnailRef} className="thumbnails absolute bottom-10 left-1/2 transform -translate-x-1/2 flex gap-4">
        {images.map((img, index) => (
          <div key={index} className="thumbnail w-20 h-20 border-2 border-gray-400 rounded-lg overflow-hidden cursor-pointer">
            <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="navigation-buttons absolute top-1/2 w-full flex justify-between px-10 transform -translate-y-1/2">
        <button
          ref={prevButtonRef}
          onClick={() => moveSlider("prev")}
          className="bg-black bg-opacity-50 p-2 rounded-full hover:bg-opacity-75 text-white"
        >
          {"<"}
        </button>
        <button
          ref={nextButtonRef}
          onClick={() => moveSlider("next")}
          className="bg-black bg-opacity-50 p-2 rounded-full hover:bg-opacity-75 text-white"
        >
          {">"}
        </button>
      </div>
    </div>
  );
};

export default Carousel;