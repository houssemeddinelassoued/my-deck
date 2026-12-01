import type { Contexte } from '../contexte';
import type { Routeur } from '../http';
import { routesDisponibilites } from './disponibilites';
import { routesEspaces } from './espaces';
import { routesIcal } from './ical';
import { routesListeAttente } from './liste-attente';
import { routesReservations } from './reservations';

/** Chaque module de routes s'enregistre ici. Une nouvelle route = un fichier + une ligne. */
export const MODULES_DE_ROUTES: ((r: Routeur, ctx: Contexte) => void)[] = [routesEspaces, routesDisponibilites, routesReservations, routesIcal, routesListeAttente];
