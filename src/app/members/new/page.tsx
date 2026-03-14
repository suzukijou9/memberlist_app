'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useMembers } from '@/context/MembersContext';
import MemberForm from '@/components/MemberForm';
import { MemberInput } from '@/lib/types';

export default function NewMemberPage() {
  const router = useRouter();
  const { addMember } = useMembers();
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(data: MemberInput) {
    setIsSubmitting(true);
    try {
      const member = await addMember(data);
      router.replace(`/members/${member.id}`);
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
        <h1 className="text-lg font-semibold text-gray-900">新規メンバー</h1>
      </header>

      {/* Form */}
      <div className="flex-1 overflow-y-auto">
        <MemberForm
          onSubmit={handleSubmit}
          onCancel={() => router.back()}
          submitLabel="追加する"
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
}
