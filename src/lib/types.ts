export interface Member {
  id: string;
  name: string;
  nameKana?: string;
  department: string;
  role?: string;
  photo?: string; // base64 data URL
  email?: string;
  phone?: string;
  notes?: string;
  tags?: string[];
  createdAt: number;
  updatedAt: number;
}

export type MemberInput = Omit<Member, 'id' | 'createdAt' | 'updatedAt'>;
