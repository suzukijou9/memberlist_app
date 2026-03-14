'use client';

import { useState, useRef } from 'react';
import { Camera, X } from 'lucide-react';
import { Member, MemberInput } from '@/lib/types';

interface MemberFormProps {
  initial?: Partial<Member>;
  onSubmit: (data: MemberInput) => void | Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
  isSubmitting?: boolean;
}

export default function MemberForm({
  initial,
  onSubmit,
  onCancel,
  submitLabel = '保存する',
  isSubmitting = false,
}: MemberFormProps) {
  const [name, setName] = useState(initial?.name ?? '');
  const [nameKana, setNameKana] = useState(initial?.nameKana ?? '');
  const [department, setDepartment] = useState(initial?.department ?? '');
  const [role, setRole] = useState(initial?.role ?? '');
  const [email, setEmail] = useState(initial?.email ?? '');
  const [phone, setPhone] = useState(initial?.phone ?? '');
  const [notes, setNotes] = useState(initial?.notes ?? '');
  const [tagsInput, setTagsInput] = useState(
    initial?.tags?.join(', ') ?? ''
  );
  const [photo, setPhoto] = useState<string | undefined>(initial?.photo);
  const fileRef = useRef<HTMLInputElement>(null);

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !department.trim()) return;
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    await onSubmit({
      name: name.trim(),
      nameKana: nameKana.trim() || undefined,
      department: department.trim(),
      role: role.trim() || undefined,
      email: email.trim() || undefined,
      phone: phone.trim() || undefined,
      notes: notes.trim() || undefined,
      tags: tags.length > 0 ? tags : undefined,
      photo,
    });
  }

  const isValid = name.trim().length > 0 && department.trim().length > 0;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 px-4 py-4 pb-safe">
      {/* Photo picker */}
      <div className="flex justify-center py-2">
        <div className="relative">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="w-24 h-24 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center"
          >
            {photo ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo}
                  alt="プレビュー"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                  <Camera size={20} className="text-white drop-shadow" />
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center gap-1.5 text-gray-400">
                <Camera size={24} />
                <span className="text-xs font-medium">写真を追加</span>
              </div>
            )}
          </button>
          {photo && (
            <button
              type="button"
              onClick={() => setPhoto(undefined)}
              className="absolute -top-1 -right-1 w-6 h-6 bg-gray-800 text-white rounded-full flex items-center justify-center shadow"
            >
              <X size={12} />
            </button>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePhotoChange}
          />
        </div>
      </div>

      {/* Fields */}
      <div className="flex flex-col gap-5">
        <Field label="名前 *">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="田中 太郎"
            required
            autoComplete="name"
            className="field-input"
          />
        </Field>

        <Field label="ふりがな">
          <input
            type="text"
            value={nameKana}
            onChange={(e) => setNameKana(e.target.value)}
            placeholder="たなか たろう"
            className="field-input"
          />
        </Field>

        <Field label="部署 *">
          <input
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            placeholder="営業部"
            required
            className="field-input"
          />
        </Field>

        <Field label="役職・肩書き">
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="営業担当"
            className="field-input"
          />
        </Field>

        <Field label="メールアドレス">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tanaka@company.com"
            inputMode="email"
            autoComplete="email"
            className="field-input"
          />
        </Field>

        <Field label="電話番号">
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="090-1234-5678"
            inputMode="tel"
            autoComplete="tel"
            className="field-input"
          />
        </Field>

        <Field label="タグ">
          <input
            type="text"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="先輩, メンター（カンマ区切り）"
            className="field-input"
          />
        </Field>

        <Field label="メモ">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="特徴や覚えておきたいことを自由に記入..."
            rows={4}
            className="field-input resize-none"
          />
        </Field>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 pt-2 pb-4">
        <button
          type="submit"
          disabled={!isValid || isSubmitting}
          className="w-full py-4 bg-black text-white text-base font-semibold rounded-2xl disabled:opacity-40 active:bg-gray-800 transition-colors"
        >
          {isSubmitting ? '保存中...' : submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="w-full py-4 text-gray-500 text-base font-medium"
        >
          キャンセル
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-600">{label}</label>
      {children}
    </div>
  );
}
