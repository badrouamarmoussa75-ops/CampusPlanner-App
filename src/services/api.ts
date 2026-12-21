import { Tache } from '../types/tache';

// Remplacer par l'IP de la machine pour un test sur appareil physique
const API_URL = 'http://192.168.1.104:3000/api/taches';

// Définition 
export async function fetchTaches(search?: string, priorite?: string, status?: string): Promise<Tache[]> {
  const params = new URLSearchParams();
  if (search) params.append('q', search);
  if (priorite) params.append('priorite', priorite);
  if (status) params.append('status', status);

  const res = await fetch(`${API_URL}?${params.toString()}`);
  if (!res.ok) throw new Error('Erreur lors du chargement des tâches');
  return res.json();
}

export async function fetchTacheParId(id: string): Promise<Tache> {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error('Tâche introuvable');
  return res.json();
}

export async function ajouterTache(tache: Omit<Tache, 'id' | 'terminee'>): Promise<Tache> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tache),
  });
  if (!res.ok) throw new Error('Erreur lors de la création de la tâche');
  return res.json();
}

export async function modifierTache(id: string, updates: Partial<Tache>): Promise<Tache> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error('Erreur lors de la mise à jour');
  return res.json();
}

export async function supprimerTache(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Erreur lors de la suppression');
}