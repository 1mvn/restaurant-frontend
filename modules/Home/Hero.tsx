import Button from "@/components/Button"
import HeaderContent from "@/components/HeaderContent"
import Image from "next/image"
import Link from "next/link"
import { FaArrowRight } from "react-icons/fa"

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="containers hero-bg pt-13.75 relative pb-25 px-17 rounded-[50px]">
        <HeaderContent />
        <Image className="absolute bottom-0 m-auto right-40 top-20 scale-[1.5]" src={"/hero-bg.png"} alt="Hero bg" width={622} height={832} />
        <Image className="absolute scale-[1.5] top-40 left-0" src={"/leaf.png"} alt="Hero bg" width={140} height={732} />
        <div className="w-82 pt-45.25 pb-25">
          <h1 className="text-[54px] capitalize leading-[155%] text-black font-black">ВКУСНАЯ ЕДА ЖДЕТ ТЕБЯ!</h1>
          <Link href="/menu">
            <Button title="Посмотреть меню" icon={<FaArrowRight />} iconPosition="right" extraClass="text-[16px] px-8 py-4 rounded-tl-[13px] rounded-tr-[13px] rounded-bl-[13px] rounded-br-none" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero