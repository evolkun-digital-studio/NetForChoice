"use client";

import { ChevronRight } from "lucide-react";
import { FadeUp } from "@/components/FadeUp";
import liquidCooledImage from "@/assets/news-liquid-cooled-ai.webp?url";
import cloudGpuImage from "@/assets/news-cloud-gpu.webp?url";
import operationsImage from "@/assets/news-operations-excellence.webp?url";
import noidaHallImage from "@/assets/news-noida-hall-2.webp?url";

type NewsItem = {
  title: string;
  date: string;
  category: string;
  tile: { title: string; subtitle: string; image: string };
};

const NEWS: NewsItem[] = [
  {
    title: "NetForChoice showcases liquid-cooled AI halls at Infra Summit",
    date: "Mar 2026",
    category: "Event",
    tile: {
      title: "Liquid-cooled AI halls",
      subtitle: "Live at Infra Summit 2026",
      image: liquidCooledImage,
    },
  },
  {
    title: "NetForChoice Cloud GPU goes live in three regions",
    date: "Jan 2026",
    category: "Product",
    tile: {
      title: "NetForChoice Cloud GPU",
      subtitle: "Now in three regions",
      image: cloudGpuImage,
    },
  },
  {
    title: "Recognised for data center operations excellence",
    date: "Nov 2025",
    category: "Award",
    tile: {
      title: "Operations Excellence",
      subtitle: "Industry Awards 2025",
      image: operationsImage,
    },
  },
  {
    title: "Our Noida campus adds a second AI-ready hall",
    date: "Aug 2025",
    category: "Expansion",
    tile: {
      title: "Noida Campus, Hall 2",
      subtitle: "AI-ready from day one",
      image: noidaHallImage,
    },
  },
];

export function News() {
  return (
    <section id="news" className="news-section" aria-labelledby="news-title">
      <div className="news-section__inner">
        <div className="news-section__header">
          <h2 id="news-title" className="news-section__title">
            News and events
          </h2>
          <a href="#news" className="news-section__all">
            View all <ChevronRight size={16} strokeWidth={1.75} aria-hidden />
          </a>
        </div>

        <ul className="news-grid">
          {NEWS.map((item, index) => (
            <li key={item.title} className="news-card">
              <FadeUp delay={index * 0.06}>
                <a href="#news" className="news-card__link">
                  <div className="news-tile" aria-hidden="true">
                    <img
                      src={item.tile.image}
                      alt=""
                      width={800}
                      height={800}
                      loading="lazy"
                      className="news-tile__image"
                    />
                    <div className="news-tile__body">
                      <p className="news-tile__title">{item.tile.title}</p>
                      <p className="news-tile__subtitle">{item.tile.subtitle}</p>
                    </div>
                  </div>
                  <h3 className="news-card__title">{item.title}</h3>
                  <p className="news-card__meta">
                    <span>{item.date}</span>
                    <span>{item.category}</span>
                  </p>
                  <span className="news-card__more">
                    Read more <ChevronRight size={14} strokeWidth={1.75} aria-hidden />
                  </span>
                </a>
              </FadeUp>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
