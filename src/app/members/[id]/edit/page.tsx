'use client';

import { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useMembers } from '@/context/MembersContext';
import MemberForm from '@/components/MemberForm';
import { MemberInput } from '@/lib/types';
import Link from 'next/link';

export default function EditMemberPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { getMemberById, updateMember } = useMembers();
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  async function handleSubmit(data: MemberInput) {
    setIsSubmitting(true);
    try {
      await updateMember(id, data);
      router.back();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col min-h-svh bg-white">
      {/* Header */}
      <header className="flex items-center gap-2 px-4 pt-safe-top pb-3 border-b border-gray-100 flex-shrink-0">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 flex items-center justify-center -ml-2 active:bg-gray-100 rounded-full transition-colors"
          aria-label="戻る"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-semibold text-gray-900">メンバーを編集</h1>
      </header>

      {/* Form */}
      <div className="flex-1 overflow-y-auto">
        <MemberForm
          initial={member}
          onSubmit={handleSubmit}
          onCancel={() => router.back()}
          submitLabel="更新する"
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
}
