import React from "react";

export const Philosophy = () => {
  return (
    <div className="px-8">
      <section className="w-full max-w-6xl mx-auto flex flex-col items-start gap-4 py-24 ">
        <h2 className="bg-accent-1 py-1 px-2">Philosophy</h2>
        <blockquote className="text-4xl leading-snug ">
          &ldquo;
          {
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus, nostrum unde at aperiam harum reiciendis obcaecati quod vero, nulla illum nam. Deleniti hic delectus id!"
          }
          &rdquo;
        </blockquote>
      </section>
    </div>
  );
};
