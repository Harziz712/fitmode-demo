import { ArrowUpRight } from 'lucide-react';
import React from 'react'
import GradientText from './GradientText';

type ValueBoxProps = {
  image: string;
  imagePosition?: string;
  id: string
  title: string;
  description?: string;
}

const ValueBox: React.FC<ValueBoxProps> = ({ image, imagePosition = 'bg-center', id, title, description }) => {
  return (
    <div
      data-reveal
      className="group relative overflow-hidden h-[360px] w-full rounded-[25px] border border-neutral-700 bg-neutral-900 shadow-md cursor-pointer"
    >
      {/* Photo zooms gently on hover (gradients can't be transitioned, transforms can) */}
      <div
        aria-hidden
        className={`absolute inset-0 bg-cover bg-no-repeat ${imagePosition} transition-transform duration-700 ease-out group-hover:scale-105`}
        style={{ backgroundImage: `url(${image})` }}
      />
      {/* Readability shade + brand tint that fades in on hover */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-green-400/25 to-cyan-400/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <h3 className='absolute top-5 left-5 text-md md:text-2xl'>{id}</h3>

      <div className='absolute w-1/2 bottom-0 left-5 text-md px-5 grid grid-cols-1 py-10 md:grid-cols-3 gap-6 text-left transition-transform duration-500 ease-out group-hover:-translate-y-2'>
        <GradientText
          colors={["#22c55e", "#06b6d4", "#22c55e", "#06b6d4", "#22c55e"]}
          animationSpeed={3}
          showBorder={false}
        >
          {title}
        </GradientText>
        <p className='text-gray-300 col-span-2'>{description}</p>
      </div>

      <span
        aria-hidden
        className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm opacity-0 translate-y-2 transition duration-300 group-hover:opacity-100 group-hover:translate-y-0"
      >
        <ArrowUpRight className="h-4 w-4 text-black transition-transform duration-300 group-hover:rotate-45" />
      </span>

      {/* Gradient border effect */}
      <span
        className="pointer-events-none absolute inset-0 rounded-[25px] p-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden="true"
        style={{
          background: 'linear-gradient(to right, #22d3ee, #06b6d4)',
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
    </div>
  )
}

export default ValueBox
