import Feature from "@/components/Feature";
import { FaPizzaSlice, FaTaxi, FaUtensils } from "react-icons/fa";
import { GiChefToque } from "react-icons/gi";
import { MdTableRestaurant } from "react-icons/md";
import Text from "@/components/Text";
import { HiMiniUserGroup } from "react-icons/hi2";

const WhyUs = () => {
  const why = [
    {
      id: 1,
      title: "Качественные продукты",
      description:
        "Входные билеты в музеи, для посещения достопримечательностей",
      icon: <FaUtensils />,
    },
    {
      id: 2,
      title: "Быстрая доставка",
      description:
        "Входные билеты в музеи, для посещения достопримечательностей",
      icon: <FaTaxi />,
    },
    {
      id: 3,
      title: "Вкусные рецепты",
      description:
        "Входные билеты в музеи, для посещения достопримечательностей",
      icon: <FaPizzaSlice />,
    },
    {
      id: 4,
      title: "Уютная атмосфера",
      description:
        "Входные билеты в музеи, для посещения достопримечательностей",
      icon: <MdTableRestaurant />,
    },
    {
      id: 5,
      title: "Опытные повара",
      description:
        "Входные билеты в музеи, для посещения достопримечательностей",
      icon: <GiChefToque />,
    },
    {
      id: 6,
      title: "Обслуживания",
      description:
        "Входные билеты в музеи, для посещения достопримечательностей",
      icon: <HiMiniUserGroup />,
    },
  ];

  return (
    <section className="py-24">
      <Text title="Почему именно мы?" />

      <div className="containers mr-8 grid grid-cols-3 gap-16 ">
        {why.map((item) => (
          <Feature key={item.id} icon={item.icon} title={item.title} description={item.description} />))}
      </div>
    </section>
  );
};

export default WhyUs;