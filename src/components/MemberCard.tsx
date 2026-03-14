'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Member } from '@/lib/types';
import Avatar from './Avatar';

interface MemberCardProps {
  member: Member;
}

export default function MemberCard({ member }: MemberCardProps) {
  const subtitle = [member.department, member.role].filter(Boolean).join(' · ');

  return (
    <Link
      href={`/members/${member.id}`}
      className="flex items-center gap-3 py-3 active:bg-gray-50 transition-colors"
    >
      <Avatar member={member} size="md" />
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 truncate">{member.name}</p>
        {subtitle && (
          <p className="text-sm text-gray-500 truncate">{subtitle}</p>
        )}
      </div>
      <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
    </Link>
  );
}
