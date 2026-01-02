import { motion } from "framer-motion";
import { useState } from "react";

// Input principal con glassmorphism
export function Input({
  label,
  error,
  icon,
  className = "",
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`relative ${className}`}>
      {label && (
        <motion.label
          animate={{
            y: isFocused || props.value ? -6 : 0,
            scale: isFocused || props.value ? 0.85 : 1,
            color: isFocused ? "rgb(6, 182, 212)" : "rgb(156, 163, 175)",
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none origin-left font-medium transition-colors z-10"
        >
          {label}
        </motion.label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10">
            {icon}
          </div>
        )}

        <motion.input
          whileFocus={{ scale: 1.01 }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`
            w-full px-4 py-4 ${icon ? "pl-12" : ""}
            backdrop-blur-xl bg-white/5
            border border-white/10
            rounded-xl
            text-white placeholder-gray-500
            focus:border-cyan-400/50 focus:bg-white/10
            focus:ring-2 focus:ring-cyan-400/20
            transition-all duration-300
            outline-none
          `}
          {...props}
        />

        {/* Borde brillante al hacer focus */}
        {isFocused && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 rounded-xl border border-cyan-400/50 pointer-events-none"
          />
        )}
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-sm text-red-400 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </motion.p>
      )}
    </div>
  );
}

// Textarea futurista
export function Textarea({
  label,
  error,
  className = "",
  rows = 4,
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`relative ${className}`}>
      {label && (
        <motion.label
          animate={{
            y: isFocused || props.value ? -6 : 8,
            scale: isFocused || props.value ? 0.85 : 1,
            color: isFocused ? "rgb(6, 182, 212)" : "rgb(156, 163, 175)",
          }}
          className="absolute left-4 top-4 pointer-events-none origin-left font-medium transition-colors z-10"
        >
          {label}
        </motion.label>
      )}

      <motion.textarea
        whileFocus={{ scale: 1.01 }}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        rows={rows}
        className={`
          w-full px-4 py-4
          backdrop-blur-xl bg-white/5
          border border-white/10
          rounded-xl
          text-white placeholder-gray-500
          focus:border-cyan-400/50 focus:bg-white/10
          focus:ring-2 focus:ring-cyan-400/20
          transition-all duration-300
          outline-none
          resize-none
        `}
        {...props}
      />

      {/* Borde brillante al hacer focus */}
      {isFocused && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 rounded-xl border border-cyan-400/50 pointer-events-none"
        />
      )}

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-sm text-red-400 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </motion.p>
      )}
    </div>
  );
}

// Select futurista
export function Select({
  label,
  error,
  options = [],
  className = "",
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`relative ${className}`}>
      {label && (
        <motion.label
          animate={{
            y: isFocused || props.value ? -6 : 0,
            scale: isFocused || props.value ? 0.85 : 1,
            color: isFocused ? "rgb(6, 182, 212)" : "rgb(156, 163, 175)",
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none origin-left font-medium transition-colors z-10"
        >
          {label}
        </motion.label>
      )}

      <motion.select
        whileFocus={{ scale: 1.01 }}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={`
          w-full px-4 py-4
          backdrop-blur-xl bg-white/5
          border border-white/10
          rounded-xl
          text-white
          focus:border-cyan-400/50 focus:bg-white/10
          focus:ring-2 focus:ring-cyan-400/20
          transition-all duration-300
          outline-none
          appearance-none
          cursor-pointer
        `}
        {...props}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-[#0a0a0f] text-white"
          >
            {option.label}
          </option>
        ))}
      </motion.select>

      {/* Icono de flecha */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {isFocused && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 rounded-xl border border-cyan-400/50 pointer-events-none"
        />
      )}

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-sm text-red-400 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </motion.p>
      )}
    </div>
  );
}

// Checkbox futurista
export function Checkbox({
  label,
  checked,
  onChange,
  className = "",
  ...props
}) {
  return (
    <label className={`flex items-center gap-3 cursor-pointer group ${className}`}>
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only peer"
          {...props}
        />

        <motion.div
          whileTap={{ scale: 0.9 }}
          className={`
            w-6 h-6 rounded-lg border-2
            backdrop-blur-sm
            transition-all duration-300
            flex items-center justify-center
            ${checked
              ? "bg-gradient-to-br from-cyan-500 to-purple-600 border-cyan-400"
              : "bg-white/5 border-white/20 group-hover:border-white/40"
            }
          `}
        >
          {checked && (
            <motion.svg
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="w-4 h-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </motion.svg>
          )}
        </motion.div>
      </div>

      {label && (
        <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
          {label}
        </span>
      )}
    </label>
  );
}

// Switch futurista
export function Switch({
  label,
  checked,
  onChange,
  className = "",
  ...props
}) {
  return (
    <label className={`flex items-center gap-3 cursor-pointer group ${className}`}>
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only"
          {...props}
        />

        <motion.div
          animate={{
            backgroundColor: checked ? "rgba(6, 182, 212, 0.3)" : "rgba(255, 255, 255, 0.1)",
          }}
          className="w-14 h-8 rounded-full border border-white/20 backdrop-blur-sm"
        >
          <motion.div
            animate={{
              x: checked ? 24 : 2,
              backgroundColor: checked ? "rgb(6, 182, 212)" : "rgb(156, 163, 175)",
            }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute top-1 w-6 h-6 rounded-full shadow-lg"
          />
        </motion.div>
      </div>

      {label && (
        <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
          {label}
        </span>
      )}
    </label>
  );
}

export default Input;