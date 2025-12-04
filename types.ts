export enum Sender {
  USER = 'user',
  AI = 'ai'
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
}

export enum AgentRole {
  FRONT_DESK = 'FRONT_DESK',
  INTAKE_SPECIALIST = 'INTAKE_SPECIALIST'
}

export interface AgentConfig {
  id: AgentRole;
  name: string;
  title: string;
  description: string;
  avatarColor: string;
  systemInstruction: string;
  suggestedPrompts: string[];
}