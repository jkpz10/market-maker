export type MockAccountId = 'personal' | 'dual-role';
export type Workspace = 'guest' | 'attendee' | 'merchant';
export type BusinessCategory = 'Food' | 'Drinks' | 'Non-food' | 'Supplier' | 'Catering';
export type MockAccount = { id: MockAccountId; name: string; initials: string };
export type MockBusiness = { id: string; name: string; category: BusinessCategory };
export type PendingAction = { type: 'save' | 'apply'; eventId: string };
