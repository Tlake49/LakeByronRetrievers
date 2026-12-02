"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { sitePath } from "../sitePath";

const testimonials = [
  {
    name: "Max",
    dog: "Tibbs",
    image: "/images/testimonials/tibbs.jpg",
    alt: "Tibbs the retriever with his owners after training",
    preview: "Jackson was equipped, professional, and proficient at training our puppy Tibbs. He was open about the entire process throughout, gave honest feedback of areas of weaknesses and strengths...",
    paragraphs: [
      "Jackson was equipped, professional, and proficient at training our puppy Tibbs. He was open about the entire process throughout, gave honest feedback of areas of weaknesses and strengths, and recommended strategies for lifelong hunting. His patience showed through being able to “tame” our puppy and turn him into a great hunting dog. The property used to train contains all variety of landscape to cover all areas the dog may come across, from lakes and slough, to wooded areas, and open prairie grass. His passion and professionalism show and we will be using him again in the future.",
    ],
  },
  {
    name: "Nathan",
    dog: "Dexter",
    image: "/images/testimonials/dexter.jpg",
    alt: "Dexter the retriever with his owner after an upland hunt",
    preview: "Jackson was a 10/10 trainer for my new gun dog. I got timely updates on how he was doing, photos when needed and even the chance to go up and get myself trained a bit...",
    paragraphs: [
      "Jackson was a 10/10 trainer for my new gun dog. I got Timely updates on how he was doing, photos when needed and even the chance to go up and get myself trained a bit so I didn’t get out performed by the dog (dog still outperforms me).",
      "Dexter is currently 10 ish months old, and he is running circles around some dogs that have been hunting for years. Some of the retrieves he pulls off are unreal.",
      "Dexter also listens incredibly at home. He is the perfect balance of homey and ready to roll when that ecollar goes on.",
      "Thanks Jackson! I’ll be bringing future dogs here all day, everyday.",
    ],
  },
] as const;

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [selected, setSelected] = useState<(typeof testimonials)[number] | null>(null);

  function scroll(direction: number) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * (track.firstElementChild?.clientWidth ?? 360) + direction * 20, behavior: "smooth" });
  }

  function openReview(review: (typeof testimonials)[number], trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setSelected(review);
    requestAnimationFrame(() => dialogRef.current?.showModal());
  }

  function closeReview() {
    dialogRef.current?.close();
    triggerRef.current?.focus();
  }

  return (
    <section className="section testimonials-section" aria-labelledby="testimonials-heading">
      <div className="testimonials-heading">
        <div>
          <p className="kicker">From the field and home</p>
          <h2 id="testimonials-heading">Good dogs. Happy owners.</h2>
        </div>
        <div className="testimonials-controls" aria-label="Scroll testimonials">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous testimonial">←</button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next testimonial">→</button>
        </div>
      </div>
      <div className="testimonials-track" ref={trackRef}>
        {testimonials.map((review) => (
          <article className="testimonial-card" key={review.dog}>
            <div className="testimonial-photo">
              <Image src={sitePath(review.image)} alt={review.alt} fill sizes="(max-width: 767px) 82vw, 310px" />
            </div>
            <div className="testimonial-content">
              <p className="testimonial-dog">Meet {review.dog}</p>
              <blockquote>“{review.preview}”</blockquote>
              <div className="testimonial-card-bottom">
                <span>— {review.name}</span>
                <button type="button" onClick={(event) => openReview(review, event.currentTarget)} aria-label={`Read ${review.name}'s full review about ${review.dog}`}>Read full review ↗</button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <dialog className="testimonial-dialog" ref={dialogRef}>
        {selected && (
          <div className="testimonial-dialog-inner">
            <button className="testimonial-close" type="button" onClick={closeReview} aria-label="Close testimonial">×</button>
            <div className="testimonial-dialog-photo">
              <Image src={sitePath(selected.image)} alt={selected.alt} fill sizes="(max-width: 767px) 100vw, 45vw" />
            </div>
            <div className="testimonial-dialog-copy">
              <p className="kicker">{selected.dog}’s story</p>
              <h2>In {selected.name}’s words.</h2>
              <div className="testimonial-full-text">
                {selected.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <p className="testimonial-attribution">— {selected.name}</p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
