'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Plus, Search, Users } from 'lucide-react';
import { useMembers } from '@/context/MembersContext';
import MemberCard from '@/components/MemberCard';

export default function HomePage() {
  const { members, loading } = useMembers();
  const [query, setQuery] = useState('');
  const [activeDept, setActiveDept] = useState('');

  const departments = useMemo(() => {
    const depts = new Set(members.map((m) => m.department).filter(Boolean));
    return Array.from(depts).sort();
  }, [members]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter((m) => {
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.nameKana?.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        m.role?.toLowerCase().includes(q) ||
        m.notes?.toLowerCase().includes(q) ||
        m.tags?.some((t) => t.toLowerCase().includes(q));
      const matchesDept = !activeDept || m.department === activeDept;
      return matchesQuery && matchesDept;
    });
  }, [members, query, activeDept]);

  return (
    <div className="flex flex-col h-svh bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-4 pt-safe-top pb-3 border-b border-gray-100 flex-shrink-0">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900">
            メンバーリスト
          </h1>
          {!loading && (
            <p className="text-xs text-gray-400 mt-0.5">
              {members.length}人のメンバー
            </p>
          )}
        </div>
        <Link
          href="/members/new"
          className="w-11 h-11 flex items-center justify-center bg-black text-white rounded-full active:bg-gray-800 transition-colors"
          aria-label="メンバーを追加"
        >
          <Plus size={22} />
        </Link>
      </header>

      {/* Search bar */}
      <div className="px-4 pt-3 pb-2 flex-shrink-0">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="名前、部署、メモで検索"
            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 transition-shadow"
          />
        </div>
      </div>

      {/* Department filter */}
      {departments.length > 0 && (
        <div className="flex gap-2 px-4 pb-2 overflow-x-auto scrollbar-hide flex-shrink-0">
          <FilterChip
            label="すべて"
            active={activeDept === ''}
            onClick={() => setActiveDept('')}
          />
          {departments.map((dept) => (
            <FilterChip
              key={dept}
              label={dept}
              active={activeDept === dept}
              onClick={() => setActiveDept(dept === activeDept ? '' : dept)}
            />
          ))}
        </div>
      )}

      {/* Member list */}
      <div className="flex-1 overflow-y-auto px-4 pb-safe-bottom">
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="w-6 h-6 border-2 border-gray-200 border-t-gray-900 rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState hasFilter={!!(query || activeDept)} />
        ) : (
          <div className="divide-y divide-gray-100">
            {filtered.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
        active
          ? 'bg-gray-900 text-white'
          : 'bg-gray-100 text-gray-600 active:bg-gray-200'
      }`}
    >
      {label}
    </button>
  );
}

function EmptyState({ hasFilter }: { hasFilter: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center h-60 gap-3 text-gray-400">
      <Users size={48} strokeWidth={1.5} />
      <p className="text-sm text-center">
        {hasFilter
          ? '該当するメンバーが見つかりません'
          : '右上の＋ボタンでメンバーを追加しましょう'}
      </p>
    </div>
  );
}
