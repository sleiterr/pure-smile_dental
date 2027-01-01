import React from "react";

const CardFeedbacks = ({ children, className }: CardFeedbacksProps) => {
  return (
    <div
      className={`rounded-2xl bg-white border border-card-border-feedbacks p-6 w-full max-w-[364px] h-full h-[390px] shadow-card-feedbacks mx-auto ${className}`}
    >
      {children}
    </div>
  );
};

export default CardFeedbacks;

type CardFeedbacksProps = {
  children: React.ReactNode;
  className?: string;
};
