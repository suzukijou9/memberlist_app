import { Member } from './types';

let _localforage: typeof import('localforage') | null = null;

async function getStore() {
  if (!_localforage) {
    const localforage = await import('localforage');
    _localforage = localforage.default;
    _localforage.config({
      name: 'memberlist',
      storeName: 'members',
      driver: _localforage.INDEXEDDB,
    });
  }
  return _localforage;
}

export async function getMembers(): Promise<Member[]> {
  const store = await getStore();
  const members: Member[] = [];
  await store.iterate<Member, void>((value) => {
    members.push(value);
  });
  return members.sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function getMember(id: string): Promise<Member | null> {
  const store = await getStore();
  return await store.getItem<Member>(id);
}

export async function saveMember(member: Member): Promise<void> {
  const store = await getStore();
  await store.setItem(member.id, member);
}

export async function deleteMember(id: string): Promise<void> {
  const store = await getStore();
  await store.removeItem(id);
}
