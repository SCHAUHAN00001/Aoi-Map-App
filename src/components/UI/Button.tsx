import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
};

export default function Button({ children, className = "", ...rest }: Props) {
  return (
    <button
      {...rest}
      className={
        "px-3 py-2 rounded-md bg-sky-600 hover:bg-sky-700 text-white text-sm " +
        className
      }
    >
      {children}
    </button>
  );
}
