"use client";
import GalleryCard from "@/components/GalleryCard";
import { useState, useEffect } from "react";
import { getNews } from "@/service"; // 👈 1. импортировать
import { News as NewsTypes } from "@/@types";

const News = () => {
  const [news, setNews] = useState<NewsTypes[]>([]); // 👈 2. стейт для данных
  const [loading, setLoading] = useState(false); // 👈 3. стейт для loading

  // 👇 4. запрос к бекенду
  useEffect(() => {
    setLoading(true);
    getNews()
      .then(setNews)
      .finally(() => setLoading(false));
  }, []);

  const itemsPerPage = 3;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(news.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = news.slice(startIndex, startIndex + itemsPerPage);


  return (
    <section>
      <div className="grid grid-cols-3 gap-10 justify-items-center mt-40">
        {currentItems.map((item) => (
          <GalleryCard key={item.id} item={item} />
        ))}
      </div>

      {/* 👇 вот это верните из вашего оригинального кода */}
      <div className="flex justify-center items-center gap-3 mt-30">
        {[...Array(totalPages)].map((_, index) => {
          const page = index + 1;
          return (
            <button key={page} onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 rounded-full border border-gray-800 flex items-center justify-center transition
              ${currentPage === page ? "bg-[#F5D7D7] text-black" : "bg-white/40 text-black/80 hover:bg-white"}`}>
              {page}
            </button>
          );
        })}
        <div className="w-8 h-8 rounded-full bg-black/20 hover:bg-white flex items-center justify-center text-[15px]">...</div>
        <button onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          className="w-2 h-2 rounded-full bg-black/0 hover:text-gray/70 flex items-center justify-center text-[35px]">›
        </button>
      </div>
    </section>
  );
};

export default News;