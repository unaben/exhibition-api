export interface AuthenticationSectionProps {
  authToken: string;
  authStatus: string;
  tokenCreatedAt: string;
  onAuth: () => void;
  onCopy: (text: string) => void;
}