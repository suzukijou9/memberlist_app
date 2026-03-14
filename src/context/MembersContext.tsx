'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import { Member, MemberInput } from '@/lib/types';
import * as db from '@/lib/db';

interface MembersContextValue {
  members: Member[];
  loading: boolean;
  addMember: (input: MemberInput) => Promise<Member>;
  updateMember: (id: string, input: MemberInput) => Promise<void>;
  removeMember: (id: string) => Promise<void>;
  getMemberById: (id: string) => Member | undefined;
}

const MembersContext = createContext<MembersContextValue | null>(null);

export function MembersProvider({ children }: { children: React.ReactNode }) {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    db.getMembers().then((data) => {
      setMembers(data);
      setLoading(false);
    });
  }, []);

  const addMember = useCallback(async (input: MemberInput): Promise<Member> => {
    const now = Date.now();
    const member: Member = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    await db.saveMember(member);
    setMembers((prev) => [member, ...prev]);
    return member;
  }, []);

  const updateMember = useCallback(
    async (id: string, input: MemberInput): Promise<void> => {
      setMembers((prev) => {
        const existing = prev.find((m) => m.id === id);
        if (!existing) return prev;
        const updated: Member = {
          ...existing,
          ...input,
          id,
          createdAt: existing.createdAt,
          updatedAt: Date.now(),
        };
        db.saveMember(updated);
        return prev.map((m) => (m.id === id ? updated : m));
      });
    },
    []
  );

  const removeMember = useCallback(async (id: string): Promise<void> => {
    await db.deleteMember(id);
    setMembers((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const getMemberById = useCallback(
    (id: string) => members.find((m) => m.id === id),
    [members]
  );

  return (
    <MembersContext.Provider
      value={{ members, loading, addMember, updateMember, removeMember, getMemberById }}
    >
      {children}
    </MembersContext.Provider>
  );
}

export function useMembers() {
  const ctx = useContext(MembersContext);
  if (!ctx) throw new Error('useMembers must be used within MembersProvider');
  return ctx;
}
