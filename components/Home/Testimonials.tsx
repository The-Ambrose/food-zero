"use client";
import data from "@/data/fakeDataComments.json";
import { TestimonialCard } from "./components/TestimonialCard";
import { selectParams } from "@/lib/redux";
import { useAppSelector } from "@/hooks/redux";

export const Testimonials = () => {
  const { data: params } = useAppSelector(selectParams);

  return (
    <div className="testimonials-inner-container">
      <h3>{params?.getParams.titleCommentsHome}</h3>
      {params && (
        <div className="testiomnials-container-home">
          {data.map(({ name, id, stars, comment }) => (
            <TestimonialCard
              key={id}
              name={name}
              comment={comment}
              stars={stars}
            />
          ))}
        </div>
      )}
    </div>
  );
};
