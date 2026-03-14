'use client';

import { Member } from '@/lib/types';

const COLORS = [
  'bg-blue-500',
  'bg-emerald-500',
  'bg-violet-500',
  'bg-orange-500',
  'bg-pink-500',
  'bg-teal-500',
  'bg-rose-500',
  'bg-indigo-500',
  'bg-amber-500',
  'bg-cyan-500',
];

function getColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return COLORS[Math.abs(hash) % COLORS.length];
}

function getInitials(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return '?';
  const parts = trimmed.split(/\s+/);
  if (parts.length >= 2) {
    return parts[0][0] + parts[1][0];
  }
  return trimmed.slice(0, 2);
}

const SIZE_CLASSES = {
  sm: 'w-10 h-10 text-sm',
  md: 'w-12 h-12 text-base',
  lg: 'w-20 h-20 text-2xl',
  xl: 'w-28 h-28 text-4xl',
};

interface AvatarProps {
  member: Member;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function Avatar({ member, size = 'md' }: AvatarProps) {
  const sizeClass = SIZE_CLASSES[size];

  if (member.photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={member.photo}
        alt={member.name}
        className={`${sizeClass} rounded-full object-cover flex-shrink-0`}
      />
    );
  }

  const color = getColor(member.name);
  const initials = getInitials(member.name);

  return (
    <div
      className={`${sizeClass} ${color} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 select-none`}
    >
      {initials}
    </div>
  );
}
