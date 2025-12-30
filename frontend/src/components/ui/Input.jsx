import { forwardRef } from "react";

export const Input = forwardRef(({ className, ...props }, ref) => {
  return (
    <input
      className={`w-full px-3 py-2 bg-white/[0.03] backdrop-blur-3xl border border-white/5 rounded-2xl text-white placeholder-gray-500 
                 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.07] transition-all duration-300 shadow-inner ${className}`}
      ref={ref}
      {...props}
    />
  );
});

export default Input;