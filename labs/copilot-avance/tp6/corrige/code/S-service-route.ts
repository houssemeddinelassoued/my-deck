// src/services/booking-service.ts (ajout)
  /** Export iCalendar des réservations à venir de l'utilisateur, seulement les siennes. */
  async exportMine(user: User): Promise<string> {
    const now = this.now();
    const mine = (await this.bookings.findByOwner(user.id))
      .filter((b) => b.end > now)
      .sort((a, b) => a.start.getTime() - b.start.getTime());
    const entries = await Promise.all(
      mine.map(async (booking) => ({ booking, roomName: (await this.rooms.findById(booking.roomId))?.name ?? 'Salle supprimée' })),
    );
    return toICalendar(entries, now);
  }

// src/http/routes/index.ts (ajout)
  router.get('/bookings/mine.ics', async (_req, res) => {
    res.set('Content-Type', 'text/calendar; charset=utf-8').send(await bookings.exportMine(currentUser(res)));
  });
