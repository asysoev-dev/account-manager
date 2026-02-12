export type AccountType = 'LDAP' | 'LOCAL';

export interface LabelItem {
  text: string;
}

export interface Account {
  id: string;
  label: LabelItem[] | null;
  type: AccountType;
  login: string;
  password: string | null;
}

export interface AccountFormData {
  id: string;
  labelInput: string;
  type: AccountType;
  login: string;
  password: string | null;
}
