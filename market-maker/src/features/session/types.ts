export type MockAccountId = 'personal' | 'dual-role' | 'organizer' | 'pending-organizer';
export type Workspace = 'guest' | 'attendee' | 'merchant' | 'organizer';
export type BusinessCategory = 'Food' | 'Drinks' | 'Non-food' | 'Supplier' | 'Catering';
export type MockOrganizer = { id: string; name: string; verification: 'verified' | 'pending' };
export type MockAccount = {
  id: MockAccountId;
  name: string;
  initials: string;
  organizer?: MockOrganizer;
};
export type MockBusiness = { id: string; name: string; category: BusinessCategory };
export type PendingAction = { type: 'save' | 'apply'; eventId: string };
