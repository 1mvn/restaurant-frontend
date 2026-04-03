"use client";

import Button from "@/components/Button"
import SubmitButton from "@/components/ConfirmButton";
import HeaderContent from "@/components/HeaderContent";
import Text from "@/components/Text";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="hero-section mb-20!">
      <div className="containers hero-bg pt-13.75 relative pb-25 px-17 rounded-[50px]">
        <HeaderContent />
        <Text title="Контакты" extraClass="pt-30 text-center" />
        <div className="flex justify-center gap-32 mt-16">

          <div className="flex flex-col items-center text-center">
            <img src="/email.svg" className="w-[51px] h-[51px] mb-4" />

            <h3 className="text-lg font-semibold">Напишите нам</h3>

            <Link href={"mailto:info@bmgsoft.com"} className="text-gray-900">info@bmgsoft.com</Link>
            <Link href={"https://t.me/bmgsoft"} className="text-gray-900">t.me/bmgsoft.com</Link>
          </div>

          <div className="flex flex-col items-center text-center">
            <img src="/phone.svg" className="w-[51px] h-[51px] mb-4" />

            <h3 className="text-lg font-semibold">Позвоните нам</h3>

            <p className="text-gray-900">+998908767888</p>
            <p className="text-gray-900">+998986533232</p>
          </div>

          <div className="flex flex-col items-center text-center">
            <img src="/map.svg" className="w-[51px] h-[51px] mb-4" />

            <h3 className="text-lg font-semibold">Посетите нас</h3>

            <p className="text-gray-900">Узбекистан, Ташкент</p>
            <p className="text-gray-900">Улица, 24</p>
          </div>

        </div>

        <Text title="Написать нам" extraClass="pt-30 text-center" />
        <div className="flex flex-col gap-[20px] justify-center items-center">
          <input type="text" className="w-[804px] h-[46px]  border border-gray-900 active:border-gray-700 p-[20px]" placeholder="Ваше имя" />
          <input type="text" className="w-[804px] h-[46px]  border border-gray-900 active:border-gray-700 p-[20px]" placeholder="Ваш E-mail" />
          <input type="text" className="w-[804px] h-[46px]  border border-gray-900 active:border-gray-700 p-[20px]" placeholder="Ваш номер телефона" />
          <input type="text" className="w-[804px] h-[46px]  border border-gray-900 active:border-gray-700 p-[20px]" placeholder="Ваше сообщение" />
          <div className="flex justify-end items-end mt-4">
            <Button title="Отправить" extraClass="text-[16px] px-8 py-4 rounded-[12px]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

