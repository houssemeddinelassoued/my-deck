package guichet;

import static org.junit.jupiter.api.Assertions.assertEquals;

import guichet.depot.DepotSqlite;
import guichet.domaine.Demande;
import guichet.domaine.Normaliseur;
import guichet.pipeline.Outils;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

/** [A3.1] Le champ site_web (ajouté au contrat par la Skill) va du formulaire à la base. */
@Tag("A3.1")
class SitewebTest {
  @Test
  void siteWebEnregistre() {
    DepotSqlite depot = Commun.depot();
    Map<String, String> formulaire = new LinkedHashMap<>(Commun.reference(6));
    formulaire.put("site_web", "  https://djerba-sante.tn ");
    List<Demande.Client> clients = Config.lireListe("donnees", "clients.json").stream().map(Demande.Client::depuis).toList();
    Demande.Normalisee normalisee = Normaliseur.normaliser(formulaire, LocalDate.parse("2026-11-14"));
    Outils.Contexte ctx = new Outils.Contexte(formulaire, normalisee, "cle-site-web", Contrat.chargerSchema(), depot, clients);

    // Les faits que Claude aurait extraits de la demande n° 6, puis l'outil enregistrer_demande.
    Map<String, Object> entree = new LinkedHashMap<>();
    entree.put("client_id", "C-0256");
    entree.put("type", "question");
    entree.put("priorite", "P3");
    entree.put("client", "Djerba Santé");
    entree.put("contact", "Amel Jaziri");
    entree.put("email", "amel.jaziri@djerba-sante.tn");
    entree.put("telephone", null);
    entree.put("utilisateurs_touches", null);
    entree.put("panne_totale", false);
    entree.put("resume", "La facture d'octobre apparaît en double dans l'espace client.");
    Outils.executer("enregistrer_demande", entree, ctx);

    assertEquals("https://djerba-sante.tn", depot.lister().get(0).get("site_web"), "site_web doit arriver en base : ajoutez-le au contrat avec \"x-source\": \"formulaire\"");
  }
}
