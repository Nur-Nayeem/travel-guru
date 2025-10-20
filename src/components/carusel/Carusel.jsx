import React from "react";

const Destination = [
  {
    name: "Sajek",
    image:
      "https://tbbd-flight.s3.ap-southeast-1.amazonaws.com/blogzB8BGDn5J45LisskNSi5r3F07ohqWXZ4.png",
    details:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis officia rerum dolores sed, a voluptatum accusantium reprehenderit alias quisquam molestias explicabo est ipsum mollitia eum pariatur adipisci blanditiis enim doloribus.",
  },
  {
    name: "Sreemongol",
    image:
      "https://data.agatetravel.com/images/photogallery/2024/240425174435.jpg",
    details:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis officia rerum dolores sed, a voluptatum accusantium reprehenderit alias quisquam molestias explicabo est ipsum mollitia eum pariatur adipisci blanditiis enim doloribus.",
  },
  {
    name: "Sundorbon",
    image:
      "https://t4.ftcdn.net/jpg/13/32/41/77/360_F_1332417793_yqeWMYzDJ0tipKzOqjQZKloJo09I9RiX.jpg",
    details:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis officia rerum dolores sed, a voluptatum accusantium reprehenderit alias quisquam molestias explicabo est ipsum mollitia eum pariatur adipisci blanditiis enim doloribus.",
  },
  {
    name: "Sajek",
    image:
      "https://tbbd-flight.s3.ap-southeast-1.amazonaws.com/blogzB8BGDn5J45LisskNSi5r3F07ohqWXZ4.png",
    details:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis officia rerum dolores sed, a voluptatum accusantium reprehenderit alias quisquam molestias explicabo est ipsum mollitia eum pariatur adipisci blanditiis enim doloribus.",
  },
  {
    name: "Sreemongol",
    image:
      "https://data.agatetravel.com/images/photogallery/2024/240425174435.jpg",
    details:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis officia rerum dolores sed, a voluptatum accusantium reprehenderit alias quisquam molestias explicabo est ipsum mollitia eum pariatur adipisci blanditiis enim doloribus.",
  },
  {
    name: "Sundorbon",
    image:
      "https://t4.ftcdn.net/jpg/13/32/41/77/360_F_1332417793_yqeWMYzDJ0tipKzOqjQZKloJo09I9RiX.jpg",
    details:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis officia rerum dolores sed, a voluptatum accusantium reprehenderit alias quisquam molestias explicabo est ipsum mollitia eum pariatur adipisci blanditiis enim doloribus.",
  },
];

const Carusel = ({ currentSlide, setCurrentSlide }) => {
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev === 0 ? Destination.length - 1 : prev - 1));
  const nextSlide = () =>
    setCurrentSlide((prev) => (prev === Destination.length - 1 ? 0 : prev + 1));

  return (
    <div className="carousel w-full h-screen absolute top-0">
      <div className="carousel-item relative w-full">
        <div className="w-screen h-screen bg-[#00000090] absolute z-20"></div>
        <div className="absolute top-28 left-16 lg:top-40 xl:top-56 lg:left-28 z-50 lg:w-[350px] xl:w-[450px]">
          <h2 className="text-white text-5xl font-bold">
            {Destination[currentSlide].name}
          </h2>
          <p className="text-white my-5">{Destination[currentSlide].details}</p>
          <button className="btn">Booking</button>
        </div>
        <img src={Destination[currentSlide].image} className="w-full" />
        <div className="absolute left-[45%] right-[45%] top-[94%] flex -translate-y-1/2 transform justify-between z-50">
          <button onClick={prevSlide} className="btn btn-circle">
            ❮
          </button>
          <button onClick={nextSlide} className="btn btn-circle">
            ❯
          </button>
        </div>
      </div>
    </div>
  );
};

export default Carusel;
