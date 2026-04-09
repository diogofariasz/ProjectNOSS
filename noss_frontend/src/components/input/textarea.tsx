import React from "react";

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasErrors?: boolean
};

export function TextArea({ hasErrors, ...props }: TextAreaProps) {
  const baseClasses =
    "resize-none size-28 w-full focus:border-neutral-50 focus:ring-1 focus:ring-neutral-50 focus:placeholder:text-neutral-50 focus:outline-none text-neutral-50 opacity-50 placeholder:text-body-g placeholder:font-lato placeholder:text-neutral-400 border-[0.5px] rounded-[5px] border-neutral-300 p-4";

  const border = hasErrors ? 'border-red-400 focus:border-red-400 focus:ring-red-400 focus:placeholder:text-red-400' : ""

  return (
    <textarea
      {...props}
      className={`${baseClasses} ${border} ${props.className ?? ""}`}
    />
  );
}
