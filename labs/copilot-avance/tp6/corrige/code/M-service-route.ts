// src/services/room-service.ts (ajout)
  /** Taux d'occupation d'une salle (lecture seule : ni propriétaire ni objet dans la réponse). */
  async occupancy(roomId: string, from: string, to: string): Promise<Occupancy & { roomId: string; from: string; to: string }> {
    if (from > to) throw new ValidationError('from doit précéder to');
    if (spanDays(from, to) > 31) throw new ValidationError('La période est limitée à 31 jours');
    if (!(await this.rooms.findById(roomId))) throw new NotFoundError('Salle introuvable');
    return { roomId, from, to, ...occupancy(await this.bookings.findByRoom(roomId), from, to) };
  }

// src/http/schemas/index.ts (ajout)
const day = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date attendue : AAAA-MM-JJ')
  .refine((d) => !Number.isNaN(Date.parse(`${d}T00:00:00Z`)) && new Date(`${d}T00:00:00Z`).toISOString().startsWith(d), 'Date invalide');
export const occupancyQuerySchema = z.object({ from: day, to: day });
export type OccupancyQuery = z.infer<typeof occupancyQuerySchema>;

// src/http/routes/index.ts (ajout)
  router.get('/rooms/:id/occupancy', requireRole('admin'), validate('params', idParamsSchema), validate('query', occupancyQuerySchema), async (_req, res) => {
    const { id } = res.locals.params as IdParams;
    const { from, to } = res.locals.query as OccupancyQuery;
    res.json(await rooms.occupancy(id, from, to));
  });
