import { forwardRef } from "react";

export const Textarea = forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea
      className={`w-full px-5 py-4 bg-white/[0.03] backdrop-blur-3xl border border-white/5 rounded-2xl text-white placeholder-gray-500 
                 resize-none focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.07] transition-all duration-300 shadow-inner ${className}`}
      ref={ref}
      {...props}
    />
  );
});

export default Textarea;