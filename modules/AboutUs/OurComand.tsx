// components/OurComand.tsx
import TeamCard from "@/components/TeamCard"
import Text from "@/components/Text"

type TeamMember = {
  id: number
  name: string
  role: string
  image: string
}

const teamData: TeamMember[] = [
  {
    id: 1,
    name: "Александр Петро",
    role: "главный повар",
    image: "/HeadCook.png",
  },
  {
    id: 2,
    name: "Александр Петро",
    role: "помощник повара",
    image: "/AssistantCook.png",
  },
  {
    id: 3,
    name: "Александр Петро",
    role: "бургер кинг",
    image: "/BurgerKing.png",
  },
  {
    id: 4,
    name: "Жулия Виллиам",
    role: "официантка",
    image: "/waitress1.png",
  },
  {
    id: 5,
    name: "Жулия Виллиам",
    role: "официантка",
    image: "/waitress2.png",
  },
  {
    id: 6,
    name: "Жулия Виллиам",
    role: "официантка",
    image: "/waitress3.png",
  },
]

const OurComand = () => {
  return (
    <section>
      <div className="mx-auto flex flex-col gap-12">
        <Text title="Наша команда" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-15">
          {teamData.map((item) => (
            <TeamCard key={item.id} image={item.image} name={item.name} role={item.role} />
          ))}
        </div>

      </div>
    </section>
  )
}

export default OurComand