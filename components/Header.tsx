'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { EmailIcon, Person, PhoneIcon } from "@/icons";
import Button from "./Button";
import LangConfig from "./LangConfig";
import { getMe, getToken, removeToken } from "@/lib/api";

const Header = () => {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const token = getToken();

        if (!token) return;

        getMe(token)
            .then((data) => setUser(data))
            .catch(() => {
                removeToken();
                setUser(null);
            });
    }, []);

    const handleLogout = () => {
        const isConfirmed = confirm("Вы точно хотите выйти из аккаунта?");

        if (!isConfirmed) return;

        removeToken();
        setUser(null);
        router.push("/");
    };

    return (
        <div>
            <header className="pt-3 pb-12">
                <div className="containers flex items-center justify-between">
                    <div className="flex items-center gap-7">
                        <Link
                            href={"tel:+998(90)758383833"}
                            className="flex items-center gap-3 text-black duration-300 hover:text-[#ffd903]"
                        >
                            <PhoneIcon />
                            <span className="text-[14.5px] leading-[100%]">
                                +998(90)758383833
                            </span>
                        </Link>

                        <Link
                            href={"mailto:info@bmgsoft.com"}
                            className="flex items-center gap-3 text-black duration-300 hover:text-[#ffd903]"
                        >
                            <EmailIcon />
                            <span className="text-[14.5px] leading-[100%]">
                                info@bmgsoft.com
                            </span>
                        </Link>
                    </div>

                    <div className="flex items-center gap-0.1">
                        <LangConfig />

                        {user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-[16px] leading-[100%] text-black">
                                    {user.firstName} {user.lastName}
                                </span>

                                <button
                                    onClick={handleLogout}
                                    className={`bg-black border border-transparent rounded-md text-sm hover:border-[#ffd903] text-white cursor-pointer duration-300 hover:bg-transparent hover:text-[#ffd903] flex items-center justify-center gap-2 rounded-[5px] px-2 py-1`}
                                >
                                    Выход из аккаунта
                                </button>
                            </div>
                        ) : (
                            <Link href="/sign-in">
                                <Button
                                    title="Вход в аккаунт"
                                    icon={<Person />}
                                    iconPosition="left"
                                />
                            </Link>
                        )}
                    </div>
                </div>
            </header>
        </div>
    );
};

export default Header;