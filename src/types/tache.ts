export type Priorite = 'basse' | 'moyenne' | 'haute';

export type Tache = {
  id: string;
  titre: string;
  module: string;
  dateLimite: string; // Format YYYY-MM-DD
  priorite: Priorite;
  terminee: boolean;
};