'use client';

import { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Mail,
  Phone,
  Tag,
  MessageSquare,
} from 'lucide-react';
import { useMembers } from '@/context/MembersContext';
import Avatar from '@/components/Avatar';

export default function MemberDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { getMemberById, removeMember } = useMembers();
  const [isDeleting, setIsDeleting] = useState(false);

  const member = getMemberById(id);

  if (!member) {
    return (
      <div className="flex flex-col items-center justify-center h-svh gap-4">
        <p className="text-gray-500">メンバーが見つかりません</p>
        <Link href="/" className="text-sm font-medium underline text-gray-900">
          一覧に戻る
        </Link>
      </div>
    );
  }

  async function handleDelete() {
    if (!confirm(`${member!.name}を削除しますか？\nこの操作は元に戻せません。`))
      return;
    setIsDeleting(true);
    await removeMember(member!.id);
    router.replace('/');
  }

  const addedDate = new Date(member.createdAt).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="flex flex-col min-h-svh bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-4 pt-safe-top pb-3 border-b border-gray-100 flex-shrink-0">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 flex items-center justify-center -ml-2 active:bg-gray-100 rounded-full transition-colors"
          aria-label="戻る"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex items-center gap-1">
          <Link
            href={`/members/${id}/edit`}
            className="w-10 h-10 flex items-center justify-center text-gray-600 active:bg-gray-100 rounded-full transition-colors"
            aria-label="編集"
          >
            <Pencil size={18} />
          </Link>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="w-10 h-10 flex items-center justify-center text-red-500 active:bg-red-50 rounded-full transition-colors disabled:opacity-40"
            aria-label="削除"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </header>

      {/* Profile section */}
      <div className="flex flex-col items-center pt-8 pb-6 px-6 gap-3">
        <Avatar member={member} size="xl" />
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mt-2">
            {member.name}
          </h1>
          {member.nameKana && (
            <p className="text-sm text-gray-400 mt-1">{member.nameKana}</p>
          )}
        </div>
        <div className="flex flex-wrap gap-2 justify-center mt-1">
          {member.department && (
            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
              {member.department}
            </span>
          )}
          {member.role && (
            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
              {member.role}
            </span>
          )}
        </div>
      </div>

      {/* Info rows */}
      <div className="border-t border-gray-100">
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className="flex items-center gap-4 px-6 py-4 border-b border-gray-50 active:bg-gray-50 transition-colors"
          >
            <Mail size={18} className="text-gray-400 flex-shrink-0" />
            <span className="text-sm text-gray-900 truncate">{member.email}</span>
          </a>
        )}
        {member.phone && (
          <a
            href={`tel:${member.phone}`}
            className="flex items-center gap-4 px-6 py-4 border-b border-gray-50 active:bg-gray-50 transition-colors"
          >
            <Phone size={18} className="text-gray-400 flex-shrink-0" />
            <span className="text-sm text-gray-900">{member.phone}</span>
          </a>
        )}
        {member.tags && member.tags.length > 0 && (
          <div className="flex items-start gap-4 px-6 py-4 border-b border-gray-50">
            <Tag size={18} className="text-gray-400 flex-shrink-0 mt-0.5" />
            <div className="flex flex-wrap gap-1.5">
              {member.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Notes */}
      {member.notes && (
        <div className="mx-4 mt-4 p-4 bg-gray-50 rounded-2xl">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare size={14} className="text-gray-400" />
            <p className="text-xs font-medium text-gray-400">メモ</p>
          </div>
          <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
            {member.notes}
          </p>
        </div>
      )}

      {/* Footer metadata */}
      <div className="mt-auto px-6 py-6 pb-safe-bottom">
        <p className="text-xs text-gray-300 text-center">
          追加日: {addedDate}
        </p>
      </div>
    </div>
  );
}
