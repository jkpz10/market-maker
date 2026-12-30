export type MockAccountId = 'personal' | 'dual-role' | 'organizer';
export type Workspace = 'guest' | 'attendee' | 'merchant' | 'organizer';
export type BusinessCategory = 'Food' | 'Drinks' | 'Non-food' | 'Supplier' | 'Catering';
export type MockOrganizer = { id: string; name: string };
export type MockAccount = {
  id: MockAccountId;
  name: string;
  initials: string;
  organizer?: MockOrganizer;
};
export type MockBusiness = { id: string; name: string; category: BusinessCategory };
export type PendingAction = { type: 'save' | 'apply'; eventId: string };
